"use client"

import { CheckCircle2, Sparkles } from "lucide-react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/motion"
import { aiWorkflow } from "@/data/ai-workflow"

export function AiWorkflowSection() {
  return (
    <section id="ai-workflow" className="relative py-20 lg:py-24 bg-soft-section overflow-hidden">
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 translate-x-1/3 rounded-full bg-primary/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl mb-12 lg:mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              AI Workflow
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              {aiWorkflow.headline}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{aiWorkflow.intro}</p>
          </div>
        </AnimatedSection>

        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 mb-12 lg:mb-16"
          speed="normal"
        >
          {aiWorkflow.steps.map((step, index) => (
            <StaggerItem key={step.title}>
              <article className="group relative h-full rounded-2xl border border-border bg-card p-5 sm:p-6 overflow-hidden">
                <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-primary via-accent to-transparent opacity-60" />
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-xs font-bold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-10">
          <AnimatedSection variant="fadeLeft">
            <div className="h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h3 className="text-xl font-bold text-foreground mb-4">Principles</h3>
              <ul className="space-y-3">
                {aiWorkflow.principles.map((principle) => (
                  <li key={principle} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden />
                    <span className="text-sm sm:text-base leading-relaxed">{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection variant="fadeRight">
            <div className="h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h3 className="text-xl font-bold text-foreground mb-4">Benefits for clients</h3>
              <ul className="space-y-3">
                {aiWorkflow.benefitsForClients.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-muted-foreground">
                    <Sparkles className="h-5 w-5 text-accent shrink-0 mt-0.5" aria-hidden />
                    <span className="text-sm sm:text-base leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection variant="fadeUp">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <p className="text-sm font-semibold text-foreground/70">{aiWorkflow.toolsLabel}</p>
            <div className="flex flex-wrap gap-2">
              {aiWorkflow.toolsUsed.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-foreground"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
