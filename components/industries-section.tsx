"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/motion"
import { industries } from "@/data/services"

export function IndustriesSection() {
  return (
    <section id="industries" className="relative py-20 lg:py-24 bg-soft-section overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(37,99,235,0.08), transparent 35%), radial-gradient(circle at 80% 70%, rgba(34,211,238,0.08), transparent 40%)",
        }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl mb-12 lg:mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              Industries
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              Technology for Every Business
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Industry-aware software that fits how your teams sell, serve, and scale.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" speed="normal">
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <StaggerItem key={industry.id}>
                <article className="group h-full rounded-2xl border border-border bg-card p-6 service-card-interactive relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-primary/[0.04] to-accent/[0.06]" />
                  <div className="relative">
                    <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 transition-all duration-300 group-hover:bg-primary/15 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{industry.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {industry.description}
                    </p>
                    {industry.relatedProductSlug && (
                      <Link
                        href={`/products/${industry.relatedProductSlug}`}
                        className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
                      >
                        View related product
                        <ArrowUpRight className="ml-1 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    )}
                  </div>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
