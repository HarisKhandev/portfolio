"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import {
  AnimatedSection,
  PageTransition,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion"
import {
  hasOutcome,
  type CaseStudy,
} from "@/data/case-studies"
import { ease } from "@/lib/motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

type CaseStudyDetailsProps = {
  study: CaseStudy
}

export function CaseStudyDetails({ study }: CaseStudyDetailsProps) {
  const reduced = usePrefersReducedMotion()
  const showOutcome = hasOutcome(study)
  const showCorrections = Boolean(study.aiCorrections?.trim())
  const showImages = Boolean(study.images?.length)
  const productOrLiveHref = study.productPath || study.liveUrl
  const productOrLiveLabel = study.productPath ? "View product" : "View live site"

  return (
    <PageTransition>
      <article className="bg-soft-section">
        <section className="relative bg-mesh-navy text-white pt-28 pb-16 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
            aria-hidden
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={reduced ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: ease.out }}
            >
              <Link
                href="/case-studies"
                className="inline-flex items-center text-sm text-white/60 hover:text-accent mb-8 transition-colors duration-200"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                All case studies
              </Link>
            </motion.div>

            <motion.div
              className="max-w-3xl space-y-4"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: ease.out, delay: 0.08 }}
            >
              <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-accent">
                {study.category}
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{study.name}</h1>
              <p className="text-lg text-white/70">{study.role}</p>
              {productOrLiveHref && (
                <div className="pt-2">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-xl bg-primary hover:bg-primary/90 font-semibold"
                  >
                    {study.productPath ? (
                      <Link href={productOrLiveHref}>
                        {productOrLiveLabel}
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    ) : (
                      <a href={productOrLiveHref} target="_blank" rel="noopener noreferrer">
                        {productOrLiveLabel}
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    )}
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
            <AnimatedSection variant="fadeUp">
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-foreground mb-3">Problem</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">{study.problem}</p>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp">
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">What I Built</h2>
                <ul className="space-y-3">
                  {study.whatIBuilt.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {study.aiUsage.length > 0 && (
              <AnimatedSection variant="fadeUp">
                <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">How AI helped</h2>
                  <StaggerContainer className="grid sm:grid-cols-2 gap-4" speed="fast">
                    {study.aiUsage.map((item) => (
                      <StaggerItem key={item.usedFor}>
                        <div className="rounded-xl border border-border bg-soft p-4 h-full">
                          <p className="text-sm font-semibold text-foreground">{item.usedFor}</p>
                          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                            {item.impact}
                          </p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </AnimatedSection>
            )}

            {showCorrections && (
              <AnimatedSection variant="fadeUp">
                <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-3">Where I stepped in</h2>
                  <p className="text-muted-foreground leading-relaxed">{study.aiCorrections}</p>
                </div>
              </AnimatedSection>
            )}

            {showOutcome && (
              <AnimatedSection variant="fadeUp">
                <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-3">Outcome</h2>
                  <p className="text-muted-foreground leading-relaxed">{study.outcome}</p>
                </div>
              </AnimatedSection>
            )}

            {showImages && (
              <AnimatedSection variant="fadeUp">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Screenshots</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {study.images!.map((src, index) => (
                      <div
                        key={src}
                        className="relative overflow-hidden rounded-xl border border-border bg-card aspect-[16/10]"
                      >
                        <Image
                          src={src}
                          alt={`${study.name} screenshot ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            )}

            {productOrLiveHref && (
              <AnimatedSection variant="fadeUp">
                <div className="rounded-2xl border border-border bg-navy text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">
                      {study.productPath ? "Explore the product" : "See it live"}
                    </h2>
                    <p className="mt-1 text-sm text-white/65">
                      {study.productPath
                        ? "Open the Orbit POS product page for modules, screenshots and details."
                        : "Open the deployed site in a new tab."}
                    </p>
                  </div>
                  <Button
                    asChild
                    size="lg"
                    className="rounded-xl bg-primary hover:bg-primary/90 font-semibold shrink-0"
                  >
                    {study.productPath ? (
                      <Link href={productOrLiveHref}>
                        {productOrLiveLabel}
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    ) : (
                      <a href={productOrLiveHref} target="_blank" rel="noopener noreferrer">
                        {productOrLiveLabel}
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    )}
                  </Button>
                </div>
              </AnimatedSection>
            )}
          </div>
        </section>
      </article>
    </PageTransition>
  )
}
