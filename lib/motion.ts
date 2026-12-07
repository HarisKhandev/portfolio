import type { Transition, Variants } from "motion/react"

/** Professional easing curves */
export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.45, 0, 0.55, 1] as const,
  soft: [0.22, 1, 0.36, 1] as const,
}

export const duration = {
  hover: 0.2,
  entrance: 0.55,
  section: 0.75,
  slow: 1.1,
}

export const springSoft = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.8,
}

export const springSnappy = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.entrance, ease: ease.out },
  },
}

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.entrance, ease: ease.out },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.entrance, ease: ease.out },
  },
}

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.section, ease: ease.out },
  },
}

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.section, ease: ease.out },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.entrance, ease: ease.out },
  },
}

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.section, ease: ease.soft },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
}

export const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
}

export const staggerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.12,
    },
  },
}

export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: ease.out },
  },
}

export const lineReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: ease.out },
  },
}

export const viewportOnce = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -60px 0px",
} as const

export const viewportLoose = {
  once: true,
  amount: 0.12,
  margin: "0px 0px -40px 0px",
} as const

export const reducedMotionTransition: Transition = {
  duration: 0.01,
}

export function getTransition(
  prefersReducedMotion: boolean,
  transition?: Transition,
): Transition {
  if (prefersReducedMotion) return reducedMotionTransition
  return transition ?? { duration: duration.entrance, ease: ease.out }
}
