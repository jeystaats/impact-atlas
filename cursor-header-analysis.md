# Cursor Website Header Analysis

## Header Structure

Based on scraping cursor.sh, here's how their header works:

### Main Header (Desktop)
```html
<header class="bg-theme-bg px-g2 fixed top-0 left-0 z-50 w-full">
  <div class="relative z-2 container grid h-[var(--site-header-height)] grid-cols-[1fr_auto_auto] items-center lg:grid-cols-[auto_1fr_auto]">
    <!-- Skip to content link -->
    <a href="#main" class="skipnav btn btn--sm">Skip to content</a>
    
    <!-- Logo -->
    <div class="col-start-1 col-end-2 row-start-1 row-end-2">
      <a href="/" aria-label="Homepage">Cursor Logo SVG</a>
    </div>
    
    <!-- Desktop Navigation (centered) -->
    <div class="hidden lg:block">
      <nav class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" role="navigation">
        <ul class="flex items-center justify-center">
          <li><a class="nav__link" href="/features">Features</a></li>
          <li><a class="nav__link" href="/enterprise">Enterprise</a></li>
          <li><a class="nav__link" href="/pricing">Pricing</a></li>
          <li class="relative">
            <a class="nav__btn" href="/changelog">Resources</a>
            <!-- Dropdown menu -->
          </li>
        </ul>
      </nav>
    </div>
    
    <!-- Mobile Menu Button -->
    <div class="block lg:hidden">
      <button aria-label="Open navigation" aria-expanded="false">☰</button>
    </div>
    
    <!-- CTA Buttons -->
    <div class="gap-g0.75 col-start-2 col-end-3 row-start-1 row-end-2 flex items-center justify-self-end lg:col-start-3 lg:col-end-[-1]">
      <a href="/dashboard" class="btn btn--ghost btn--sm">Sign in</a>
      <a href="/download" class="btn btn--primary btn--sm max-sm:hidden">Download</a>
    </div>
  </div>
</header>
```

**Key Points:**
- Header uses CSS Grid with responsive column layouts
- Desktop: `grid-cols-[auto_1fr_auto]` (logo | nav | CTAs)
- Mobile: `grid-cols-[1fr_auto_auto]` (logo | menu | CTAs)
- Navigation is absolutely positioned and centered on desktop
- Uses CSS custom property for height: `h-[var(--site-header-height)]`

### Mobile Navigation
```html
<nav class="bg-theme-bg px-g2 fixed inset-0 z-50 overscroll-contain transition-opacity pointer-events-none opacity-0">
  <header class="type-lg mb-v3 flex h-[var(--site-header-height)] items-center justify-end">
    <button aria-label="Close navigation">×</button>
  </header>
  <ul class="flex flex-col">
    <li><a href="/features">Features</a></li>
    <li><a href="/enterprise">Enterprise</a></li>
    <li><a href="/pricing">Pricing</a></li>
    <li><a href="/changelog">Resources</a></li>
  </ul>
</nav>
```

## Key Design Patterns

### 1. Custom Spacing System (`px-g2`)
- Uses a grid-based spacing system: `px-g2`, `px-g1`, `gap-g0.75`, etc.
- `g2` likely means "grid unit 2" - a custom spacing scale
- Similar to Tailwind but with their own naming convention

### 2. Theme System (`bg-theme-bg`)
- Uses CSS custom properties for theming: `--color-theme-bg`
- Classes like `bg-theme-bg`, `text-theme-text`, `border-theme-border-02`
- Allows easy dark/light mode switching

### 3. Fixed Positioning Strategy
- Header: `fixed top-0 left-0 z-50 w-full`
- Mobile nav: `fixed inset-0 z-50` (full screen overlay)
- Uses `inset-0` instead of `top-0 left-0 right-0 bottom-0`

### 4. Width Issue Explanation
The header has `w-full` but appears 258px wide because:

**Actual Structure:**
```html
<header class="bg-theme-bg px-g2 fixed top-0 left-0 z-50 w-full">
  <div class="relative z-2 container grid h-[var(--site-header-height)] grid-cols-[1fr_auto_auto] items-center lg:grid-cols-[auto_1fr_auto]">
    <!-- Content -->
  </div>
</header>
```

**Why it's 258px:**
- The outer `<header>` is indeed `w-full` (100% viewport width)
- The inner `<div>` has a `container` class which applies a `max-width` constraint
- On mobile/narrow viewports, the container is constrained to ~258px
- The `px-g2` padding is applied to the header, not the container
- This creates the visual effect of a narrow header despite `w-full` on the outer element

**Solution:** The header IS full width, but the content inside is constrained by the `container` class. This is intentional design - the header background spans full width, but content is centered and constrained.

### 5. Responsive Behavior
- Desktop: Horizontal nav with logo, links, and CTAs
- Mobile: Full-screen overlay menu that slides in
- Uses `hidden lg:block` and `block lg:hidden` for responsive toggling

## Implementation Approach

### Custom Spacing System
They likely have a spacing scale defined in their CSS:
```css
:root {
  --spacing-g0.25: 0.25rem;
  --spacing-g0.5: 0.5rem;
  --spacing-g1: 1rem;
  --spacing-g2: 2rem;
  /* etc */
}

.px-g2 {
  padding-left: var(--spacing-g2);
  padding-right: var(--spacing-g2);
}
```

### Theme Variables
```css
:root {
  --color-theme-bg: #ffffff;
  --color-theme-text: #000000;
  --color-theme-border-02: #e5e7eb;
}

.bg-theme-bg {
  background-color: var(--color-theme-bg);
}
```

## Why It Works Well

1. **Consistent Spacing**: Grid-based system ensures visual harmony
2. **Theme Flexibility**: Easy to switch themes by changing CSS variables
3. **Performance**: Uses CSS transforms and opacity for animations
4. **Accessibility**: Proper ARIA labels and skip links
5. **Mobile-First**: Full-screen mobile menu provides better UX on small screens

