"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/motion"
import { getFeaturedCaseStudies } from "@/data/case-studies"

export function CaseStudiesSection() {
  const studies = getFeaturedCaseStudies()

  return (
    <section id="case-studies" className="relative py-20 lg:py-24 bg-white overflow-hidden">
      <div
        className="pointer-events-none absolute -left-16 top-24 h-64 w-64 rounded-full bg-primary/5 blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl mb-12 lg:mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              Case Studies
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              Selected work, with how AI fit in
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Real projects where AI sped up scaffolding and review — and where human judgment
              stayed in charge of architecture, security and shipping.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6" speed="normal">
          {studies.map((study) => (
            <StaggerItem key={study.slug}>
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-soft-section p-6 transition-colors duration-200 hover:border-primary/30">
                <span className="inline-flex w-fit rounded-full border border-border bg-card px-2.5 py-1 text-xs font-semibold text-primary">
                  {study.category}
                </span>
                <h3 className="mt-4 text-xl font-bold text-foreground">{study.name}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{study.role}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {study.problem}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-card px-2 py-0.5 text-xs font-medium text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="mt-auto pt-5 inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
                >
                  Read case study
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection variant="fadeUp" delay={0.12} className="mt-10">
          <Link
            href="/case-studies"
            className="group inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
          >
            View all case studies
            <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
