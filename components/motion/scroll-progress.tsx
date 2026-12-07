"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export function ScrollProgress() {
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted || reduced) return null

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] pointer-events-none"
      aria-hidden
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-primary via-cyan-400 to-accent"
        style={{ scaleX }}
      />
    </div>
  )
}
