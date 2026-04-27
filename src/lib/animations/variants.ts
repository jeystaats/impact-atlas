/**
 * Shared Animation Variants
 * Single source of truth for common Framer Motion variants
 */

import type { Variants, Transition } from "framer-motion";

// =============================================================================
// TRANSITIONS
// =============================================================================

export const SPRING_TRANSITION: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 30,
};

export const SPRING_SOFT_TRANSITION: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 24,
};

export const SPRING_BOUNCY_TRANSITION: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 25,
};

export const EASE_OUT_TRANSITION: Transition = {
  duration: 0.3,
  ease: [0.22, 1, 0.36, 1],
};

export const EASE_IN_OUT_TRANSITION: Transition = {
  duration: 0.4,
  ease: [0.4, 0, 0.2, 1],
};

// =============================================================================
// STAGGER CONTAINERS
// =============================================================================

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// =============================================================================
// ITEM VARIANTS
// =============================================================================

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRING_TRANSITION,
  },
};

export const fadeInUpSmall: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRING_TRANSITION,
  },
};

export const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: SPRING_TRANSITION,
  },
};

export const fadeInScaleUp: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: SPRING_SOFT_TRANSITION,
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: SPRING_TRANSITION,
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: SPRING_TRANSITION,
  },
};

// =============================================================================
// MODAL/DRAWER VARIANTS
// =============================================================================

export const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

export const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: SPRING_SOFT_TRANSITION,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: { duration: 0.2 },
  },
};

export const drawerRightVariants: Variants = {
  hidden: { opacity: 0, x: "100%" },
  visible: {
    opacity: 1,
    x: 0,
    transition: SPRING_SOFT_TRANSITION,
  },
  exit: {
    opacity: 0,
    x: "100%",
    transition: { duration: 0.2 },
  },
};

export const drawerBottomVariants: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRING_SOFT_TRANSITION,
  },
  exit: {
    opacity: 0,
    y: "100%",
    transition: { duration: 0.2 },
  },
};

// =============================================================================
// MENU/DROPDOWN VARIANTS
// =============================================================================

export const menuVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -10,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: SPRING_BOUNCY_TRANSITION,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -10,
    transition: { duration: 0.15 },
  },
};

export const menuItemVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
  },
};

// =============================================================================
// TOAST/NOTIFICATION VARIANTS
// =============================================================================

export const toastVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: SPRING_BOUNCY_TRANSITION,
  },
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.9,
    transition: { duration: 0.2 },
  },
};

// =============================================================================
// ALIASES (for backwards compatibility)
// =============================================================================

/** @deprecated Use staggerContainer or staggerContainerSlow */
export const containerVariants = staggerContainerSlow;

/** @deprecated Use fadeInScaleUp */
export const itemVariants = fadeInScaleUp;

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Create a stagger container with custom timing
 */
export function createStaggerContainer(
  staggerChildren: number = 0.05,
  delayChildren: number = 0.1
): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

/**
 * Create a fade-in variant with custom offset
 */
export function createFadeInUp(yOffset: number = 20): Variants {
  return {
    hidden: { opacity: 0, y: yOffset },
    visible: {
      opacity: 1,
      y: 0,
      transition: SPRING_TRANSITION,
    },
  };
}
