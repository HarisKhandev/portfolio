"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/motion"
import { serviceCategories } from "@/data/services"
import { ease } from "@/lib/motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export function ServicesSection() {
  const [activeId, setActiveId] = useState(serviceCategories[0].id)
  const active = serviceCategories.find((category) => category.id === activeId) || serviceCategories[0]
  const ActiveIcon = active.icon
  const reduced = usePrefersReducedMotion()

  return (
    <section id="services" className="relative py-20 lg:py-24 bg-white overflow-hidden">
      <div
        className="pointer-events-none absolute left-0 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl mb-12 lg:mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              Services
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              Technology solutions built around your business
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              I help with POS systems, custom platforms, APIs, and business automation — from
              first idea through launch and support.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[280px_1fr] gap-6 lg:gap-8">
          <AnimatedSection variant="fadeLeft">
            <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
              {serviceCategories.map((category) => {
                const Icon = category.icon
                const isActive = category.id === activeId
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveId(category.id)}
                    className={`group relative flex items-center gap-3 rounded-xl px-4 py-3 text-left whitespace-nowrap transition-colors duration-200 overflow-hidden ${
                      isActive
                        ? "text-white shadow-lg shadow-navy/20"
                        : "bg-soft text-foreground hover:bg-muted"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="service-active"
                        className="absolute inset-0 rounded-xl bg-navy"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                          isActive ? "text-accent" : "text-primary"
                        }`}
                      />
                      <span className="text-sm font-semibold">{category.title}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </AnimatedSection>

          <AnimatedSection variant="fadeRight">
            <div className="relative rounded-2xl border border-border bg-soft-section p-6 sm:p-8 overflow-hidden">
              <div className="absolute top-0 left-0 h-1 w-full overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-primary via-accent to-primary animate-gradient-shift bg-[length:200%_100%]" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: ease.out }}
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="rounded-xl bg-primary/10 p-3 transition-transform duration-300 hover:scale-110">
                      <ActiveIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{active.title}</h3>
                      <p className="mt-2 text-muted-foreground leading-relaxed">{active.description}</p>
                    </div>
                  </div>

                  <StaggerContainer className="grid sm:grid-cols-2 gap-4" speed="fast">
                    {active.items.map((item) => {
                      const ItemIcon = item.icon
                      return (
                        <StaggerItem key={item.title}>
                          <div className="service-card-interactive group/card rounded-xl border border-border bg-card p-4 relative overflow-hidden">
                            <div className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-primary to-accent scale-y-0 origin-top transition-transform duration-300 group-hover/card:scale-y-100" />
                            <div className="flex items-center gap-2.5 mb-2">
                              <ItemIcon className="h-4 w-4 text-primary transition-transform duration-250 group-hover/card:scale-110 group-hover/card:rotate-3" />
                              <h4 className="font-semibold text-foreground text-sm">{item.title}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </StaggerItem>
                      )
                    })}
                  </StaggerContainer>
                </motion.div>
              </AnimatePresence>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
