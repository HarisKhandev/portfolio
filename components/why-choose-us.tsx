"use client"

import { CheckCircle2 } from "lucide-react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/motion"
import { whyChooseUs } from "@/data/nexstack"

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-24 bg-soft-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl mb-12 lg:mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              Why Work With Me
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              What you get when we work together
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Practical value for business owners who need a dependable developer, not an agency layer.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" speed="normal">
          {whyChooseUs.map((item) => (
            <StaggerItem key={item.title}>
              <article className="group h-full rounded-2xl border border-border bg-card p-6 service-card-interactive relative overflow-hidden">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
                <CheckCircle2 className="relative h-6 w-6 text-primary mb-4 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="relative text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="relative text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
