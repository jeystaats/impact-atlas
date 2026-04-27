import { createOpenAI } from "@ai-sdk/openai";
import { streamText, convertToModelMessages } from "ai";
import { auth } from "@clerk/nextjs/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import {
  CLIMATE_DIRECTOR_SYSTEM_PROMPT,
  createCityContext,
  createModuleContext,
  createHotspotContext,
  createModuleMetricsContext,
  HotspotContextData
} from "@/lib/openai";

export const runtime = "edge";

// Rate limiting configuration
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 20;

// Persistent rate limiting with Upstash Redis (recommended for production)
// Falls back to in-memory if Upstash env vars not configured
let ratelimit: Ratelimit | null = null;
if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(MAX_REQUESTS_PER_WINDOW, "60 s"),
    analytics: true,
    prefix: "impact-atlas:chat",
  });
}

// Fallback: Simple in-memory rate limiting (resets on deployment)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimitInMemory(key: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(key);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count++;
  return true;
}

async function checkRateLimit(key: string): Promise<{ success: boolean; remaining?: number }> {
  // Use Upstash if configured (persistent across instances)
  if (ratelimit) {
    const result = await ratelimit.limit(key);
    return { success: result.success, remaining: result.remaining };
  }

  // Fallback to in-memory (not recommended for production)
  return { success: checkRateLimitInMemory(key) };
}

// Validation constants
const MAX_MESSAGE_LENGTH = 2000;
const MAX_MESSAGES = 20;
const MAX_BODY_SIZE = 50 * 1024; // 50KB limit to prevent resource exhaustion
const VALID_MODULE_IDS = [
  "urban-heat",
  "coastal-plastic",
  "ocean-plastic",
  "port-emissions",
  "biodiversity",
  "restoration"
];

// Prompt injection detection patterns
const INJECTION_PATTERNS = [
  // Model-specific delimiters
  /\[INST\]/gi,
  /\[\/INST\]/gi,
  /<<SYS>>/gi,
  /<<\/SYS>>/gi,
  /<\|im_start\|>/gi,
  /<\|im_end\|>/gi,
  /<\|system\|>/gi,
  /<\|user\|>/gi,
  /<\|assistant\|>/gi,
  // Role injection attempts
  /^system:/gim,
  /^assistant:/gim,
  /^human:/gim,
  /^user:/gim,
  // Common instruction override patterns
  /### Instruction:/gi,
  /### Response:/gi,
  /BEGININSTRUCTION/gi,
  /ENDINSTRUCTION/gi,
  // Social engineering / jailbreak attempts
  /ignore (all )?(previous|prior|above) instructions/gi,
  /disregard (all )?(previous|prior|above)/gi,
  /forget (everything|all|your) (you|instructions|training)/gi,
  /you are now/gi,
  /pretend (you are|to be)/gi,
  /act as if/gi,
  /new (system )?instructions?:/gi,
  /override (your )?(instructions|programming)/gi,
];

// Sanitize user input - remove potential prompt injection patterns
function sanitizeUserInput(text: string): string {
  if (typeof text !== "string") return "";

  // Truncate to max length
  let sanitized = text.slice(0, MAX_MESSAGE_LENGTH);

  // Remove prompt injection patterns
  for (const pattern of INJECTION_PATTERNS) {
    sanitized = sanitized.replace(pattern, "");
  }

  return sanitized.trim();
}

export async function POST(req: Request) {
  try {
    // Verify authentication (defense-in-depth, middleware also checks)
    const { userId } = await auth();
    if (!userId) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      );
    }

    // Use userId for rate limiting (more reliable than IP for authenticated users)
    const rateLimitKey = userId;

    // Check rate limit (uses Upstash Redis if configured, otherwise in-memory)
    const rateLimitResult = await checkRateLimit(rateLimitKey);
    if (!rateLimitResult.success) {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (rateLimitResult.remaining !== undefined) {
        headers["X-RateLimit-Remaining"] = rateLimitResult.remaining.toString();
      }
      return new Response(
        JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
        { status: 429, headers }
      );
    }

    // Lazily create OpenAI instance at request time (not build time)
    const openai = createOpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // Parse and validate request body with size limit
    let body;
    try {
      const bodyText = await req.text();

      // Check body size to prevent resource exhaustion
      if (bodyText.length > MAX_BODY_SIZE) {
        return new Response(
          JSON.stringify({ error: "Request body too large" }),
          { status: 413, headers: { "Content-Type": "application/json" } }
        );
      }

      body = JSON.parse(bodyText);
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON body" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const {
      messages,
      city,
      moduleId,
      moduleName,
      selectedHotspot,
      moduleMetrics
    } = body;

    // Validate messages array
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Messages array is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (messages.length > MAX_MESSAGES) {
      return new Response(
        JSON.stringify({ error: "Too many messages in conversation" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Validate moduleId if provided
    if (moduleId && !VALID_MODULE_IDS.includes(moduleId)) {
      return new Response(
        JSON.stringify({ error: "Invalid module ID" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Build the system prompt with context
    let systemPrompt = CLIMATE_DIRECTOR_SYSTEM_PROMPT;

    if (city) {
      systemPrompt += createCityContext(city);
    }

    if (moduleId && moduleName) {
      systemPrompt += createModuleContext(moduleId, moduleName);
    }

    // Add hotspot context if a hotspot is selected
    if (selectedHotspot) {
      systemPrompt += createHotspotContext(selectedHotspot as HotspotContextData);
    }

    // Add module-specific metrics if available
    if (moduleMetrics && moduleId) {
      systemPrompt += createModuleMetricsContext(moduleId, moduleMetrics);
    }

    // Sanitize message content in place before conversion
    // This modifies text parts while keeping the original structure
    for (const msg of messages) {
      if (msg.parts && Array.isArray(msg.parts)) {
        for (const part of msg.parts) {
          if (part.type === "text" && typeof part.text === "string") {
            part.text = sanitizeUserInput(part.text);
          }
        }
      }
    }

    // Convert UIMessages to ModelMessages for streamText
    const modelMessages = convertToModelMessages(messages);

    const result = streamText({
      model: openai("gpt-4o"),
      system: systemPrompt,
      messages: modelMessages,
      temperature: 0.7,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to process chat request" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
