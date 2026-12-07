"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { AnimatedSection, FloatingElement, StaggerContainer, StaggerItem } from "@/components/motion"
import { founder } from "@/data/nexstack"
import { ease } from "@/lib/motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export function FounderSection() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="about" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[320px_1fr] gap-10 lg:gap-16 items-start">
          <AnimatedSection variant="fadeLeft">
            <div className="space-y-5">
              <motion.div
                className="relative overflow-hidden rounded-2xl border border-border shadow-lg"
                initial={reduced ? false : { clipPath: "inset(8% 8% 8% 8% round 1rem)", opacity: 0.6 }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1rem)", opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: ease.out }}
              >
                <Image
                  src={founder.image}
                  alt={founder.name}
                  width={640}
                  height={720}
                  className="w-full h-auto object-cover aspect-[4/5]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent pointer-events-none" />
              </motion.div>

              <motion.div
                className="rounded-2xl border border-border bg-soft p-5 relative overflow-hidden"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5, ease: ease.out }}
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent" />
                <p className="text-sm text-muted-foreground">Experience</p>
                <p className="font-semibold text-foreground mt-1">{founder.experience.summary}</p>
                <p className="text-sm text-primary mt-0.5">{founder.experience.company}</p>
              </motion.div>
            </div>
          </AnimatedSection>

          <AnimatedSection variant="fadeRight">
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-3">
                  About Me
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                  {founder.name}
                </h2>
                <p className="mt-2 text-lg font-medium text-primary">{founder.title}</p>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">{founder.bio}</p>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground/70 mb-3">
                  Technical Expertise
                </h3>
                <StaggerContainer className="flex flex-wrap gap-2" speed="fast">
                  {founder.technologies.map((tech, index) => (
                    <StaggerItem key={tech}>
                      <FloatingElement
                        amplitude={index % 3 === 0 ? 4 : 0}
                        duration={4 + (index % 4) * 0.4}
                        delay={index * 0.05}
                      >
                        <span className="inline-flex rounded-full border border-border bg-soft px-3 py-1.5 text-sm font-medium text-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 hover:text-primary hover:-translate-y-0.5">
                          {tech}
                        </span>
                      </FloatingElement>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
