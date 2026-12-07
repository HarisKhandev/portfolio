"use client"

import { useRef, type MouseEvent, type ReactNode, type ElementType } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type Variants,
} from "motion/react"
import { cn } from "@/lib/utils"
import {
  ease,
  duration,
  fadeIn,
  fadeLeft,
  fadeRight,
  fadeUp,
  scaleIn,
  slideUp,
  staggerContainer,
  staggerFast,
  staggerSlow,
  viewportLoose,
} from "@/lib/motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { useIsCoarsePointer } from "@/hooks/use-is-coarse-pointer"

type RevealVariant = "fadeUp" | "fadeIn" | "fadeLeft" | "fadeRight" | "scaleIn" | "slideUp"

const variantMap: Record<RevealVariant, Variants> = {
  fadeUp,
  fadeIn,
  fadeLeft,
  fadeRight,
  scaleIn,
  slideUp,
}

type MotionDivProps = HTMLMotionProps<"div">

/* ─── AnimatedSection / ScrollReveal ─── */

type AnimatedSectionProps = {
  children: ReactNode
  className?: string
  variant?: RevealVariant
  delay?: number
  once?: boolean
  amount?: number
} & Omit<MotionDivProps, "children" | "variants" | "initial" | "animate" | "whileInView">

export function AnimatedSection({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
  once = true,
  amount = 0.2,
  ...rest
}: AnimatedSectionProps) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={variantMap[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "0px 0px -50px 0px" }}
      transition={{ delay, duration: duration.entrance, ease: ease.out }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export const ScrollReveal = AnimatedSection
export const FadeIn = (props: Omit<AnimatedSectionProps, "variant">) => (
  <AnimatedSection variant="fadeIn" {...props} />
)
export const SlideUp = (props: Omit<AnimatedSectionProps, "variant">) => (
  <AnimatedSection variant="slideUp" {...props} />
)

/* ─── Stagger ─── */

type StaggerProps = {
  children: ReactNode
  className?: string
  speed?: "fast" | "normal" | "slow"
} & Omit<MotionDivProps, "children" | "variants">

export function StaggerContainer({
  children,
  className,
  speed = "normal",
  ...rest
}: StaggerProps) {
  const reduced = usePrefersReducedMotion()
  const variants =
    speed === "fast" ? staggerFast : speed === "slow" ? staggerSlow : staggerContainer

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportLoose}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
  variant = "fadeUp",
  ...rest
}: {
  children: ReactNode
  className?: string
  variant?: RevealVariant
} & Omit<MotionDivProps, "children" | "variants">) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div className={className} variants={variantMap[variant]} {...rest}>
      {children}
    </motion.div>
  )
}

/* ─── Word / Line reveal ─── */

export function WordReveal({
  text,
  className,
  as: Tag = "h1",
  delay = 0,
}: {
  text: string
  className?: string
  as?: ElementType
  delay?: number
}) {
  const reduced = usePrefersReducedMotion()
  const words = text.split(" ")

  if (reduced) {
    return <Tag className={className}>{text}</Tag>
  }

  return (
    <Tag className={cn("flex flex-wrap", className)} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden mr-[0.28em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: "110%" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              ease: ease.out,
              delay: delay + i * 0.07,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function LineReveal({
  lines,
  className,
  as: Tag = "h1",
  delay = 0,
}: {
  lines: ReactNode[]
  className?: string
  as?: ElementType
  delay?: number
}) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return <Tag className={className}>{lines}</Tag>
  }

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              ease: ease.out,
              delay: delay + i * 0.14,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/* ─── Floating element ─── */

export function FloatingElement({
  children,
  className,
  amplitude = 10,
  duration: dur = 5,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  amplitude?: number
  duration?: number
  delay?: number
}) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{
        duration: dur,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}

/* ─── Animated gradient / orbs ─── */

export function AnimatedGradient({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 animate-hero-gradient opacity-90",
        className,
      )}
      aria-hidden
    />
  )
}

export function GlowOrb({
  className,
  color = "primary",
  size = "md",
  delay = 0,
}: {
  className?: string
  color?: "primary" | "accent" | "cyan"
  size?: "sm" | "md" | "lg"
  delay?: number
}) {
  const reduced = usePrefersReducedMotion()
  const sizeClass =
    size === "sm" ? "h-40 w-40" : size === "lg" ? "h-96 w-96" : "h-64 w-64"
  const colorClass =
    color === "accent"
      ? "bg-accent/30"
      : color === "cyan"
        ? "bg-cyan-400/25"
        : "bg-primary/35"

  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl",
        sizeClass,
        colorClass,
        className,
      )}
      animate={
        reduced
          ? undefined
          : {
              x: [0, 30, -20, 0],
              y: [0, -25, 15, 0],
              scale: [1, 1.08, 0.95, 1],
            }
      }
      transition={{
        duration: 14 + delay * 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  )
}

/* ─── Magnetic button wrapper ─── */

export function MagneticButton({
  children,
  className,
  strength = 0.35,
}: {
  children: ReactNode
  className?: string
  strength?: number
}) {
  const reduced = usePrefersReducedMotion()
  const coarse = useIsCoarsePointer()
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 280, damping: 22 })
  const springY = useSpring(y, { stiffness: 280, damping: 22 })

  if (reduced || coarse) {
    return <div className={className}>{children}</div>
  }

  const onMove = (e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set(dx * strength)
    y.set(dy * strength)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={{ x: springX, y: springY }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  )
}

/* ─── 3D Tilt card ─── */

export function TiltCard({
  children,
  className,
  maxTilt = 8,
}: {
  children: ReactNode
  className?: string
  maxTilt?: number
}) {
  const reduced = usePrefersReducedMotion()
  const coarse = useIsCoarsePointer()
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 24,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 24,
  })

  if (reduced || coarse) {
    return <div className={className}>{children}</div>
  }

  const onMove = (e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={cn("preserve-3d", className)}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  )
}

/* ─── Mouse parallax layer ─── */

export function ParallaxLayer({
  children,
  className,
  intensity = 18,
}: {
  children: ReactNode
  className?: string
  intensity?: number
}) {
  const reduced = usePrefersReducedMotion()
  const coarse = useIsCoarsePointer()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 80, damping: 20 })
  const springY = useSpring(y, { stiffness: 80, damping: 20 })

  if (reduced || coarse) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = (e.clientX - rect.left) / rect.width - 0.5
        const ny = (e.clientY - rect.top) / rect.height - 0.5
        x.set(nx * intensity)
        y.set(ny * intensity)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/* ─── Gradient border card ─── */

export function GradientBorderCard({
  children,
  className,
  hoverClassName,
}: {
  children: ReactNode
  className?: string
  hoverClassName?: string
}) {
  return (
    <div className={cn("group relative rounded-2xl p-[1px]", className)}>
      <div
        className={cn(
          "absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          "bg-[conic-gradient(from_var(--border-angle),#2563eb,#22d3ee,#2563eb)]",
          "animate-border-spin",
          hoverClassName,
        )}
        aria-hidden
      />
      <div className="relative z-10 h-full rounded-[calc(1rem-1px)] bg-card">{children}</div>
    </div>
  )
}

/* ─── Page transition wrapper ─── */

export function PageTransition({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: ease.out }}
    >
      {children}
    </motion.div>
  )
}

export { ScrollProgress } from "./scroll-progress"
export { motion, viewportLoose }
