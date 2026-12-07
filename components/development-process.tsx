"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring, useTransform } from "motion/react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/motion"
import { processSteps } from "@/data/nexstack"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export function DevelopmentProcess() {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.55"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28 })
  const lineScale = useTransform(progress, [0, 1], [0, 1])

  return (
    <section className="relative py-20 lg:py-24 bg-mesh-navy text-white overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] opacity-40"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl mb-12 lg:mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent mb-3">
              How I Work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              From Idea to Implementation
            </h2>
            <p className="mt-4 text-lg text-white/65 leading-relaxed">
              A clear process that keeps your project focused, transparent, and ready for launch.
            </p>
          </div>
        </AnimatedSection>

        <div ref={ref} className="relative">
          {/* Desktop connecting line */}
          <div className="hidden lg:block absolute top-[3.25rem] left-[12.5%] right-[12.5%] h-px bg-white/10">
            {!reduced && (
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-primary via-accent to-cyan-300"
                style={{ scaleX: lineScale }}
              />
            )}
            {reduced && (
              <div className="h-full bg-gradient-to-r from-primary via-accent to-cyan-300" />
            )}
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" speed="slow">
            {processSteps.map((step, index) => (
              <StaggerItem key={step.step}>
                <div className="group relative h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.08] hover:border-accent/30 hover:-translate-y-1">
                  <div className="relative mb-2 flex items-center justify-between">
                    <span className="text-4xl font-black text-white/15 transition-colors duration-300 group-hover:text-primary/40">
                      {step.step}
                    </span>
                    <motion.span
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-bold text-accent"
                      initial={reduced ? false : { scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 * index, type: "spring", stiffness: 320, damping: 20 }}
                    >
                      {index + 1}
                    </motion.span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm text-white/60 leading-relaxed">{step.description}</p>
                  <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-accent to-transparent transition-all duration-500 group-hover:w-16" />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
