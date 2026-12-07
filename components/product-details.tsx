"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, ExternalLink, MessageSquare } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import {
  AnimatedSection,
  MagneticButton,
  PageTransition,
  ParallaxLayer,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion"
import type { Product } from "@/data/products"
import { getWhatsAppUrl } from "@/data/nexstack"
import { ease } from "@/lib/motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

type ProductDetailsProps = {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const hasDemo =
    product.status !== "coming-soon" && Boolean(product.liveDemoUrl?.trim())
  const reduced = usePrefersReducedMotion()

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
                href="/#products"
                className="inline-flex items-center text-sm text-white/60 hover:text-accent mb-8 transition-colors duration-200"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to products
              </Link>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <motion.div
                className="space-y-5"
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: ease.out, delay: 0.1 }}
              >
                <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-accent">
                  {product.category}
                </span>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{product.name}</h1>
                <p className="text-primary-foreground/80 text-lg leading-relaxed">
                  {product.overview}
                </p>
                <p className="text-sm text-accent font-medium">{product.industry}</p>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  {hasDemo ? (
                    <MagneticButton>
                      <Button
                        asChild
                        size="lg"
                        className="rounded-xl bg-primary hover:bg-primary/90 font-semibold animate-glow-pulse"
                      >
                        <a href={product.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                          Live Demo
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </MagneticButton>
                  ) : (
                    <Button
                      size="lg"
                      disabled
                      className="rounded-xl font-semibold bg-white/10 text-white/60"
                    >
                      Coming Soon
                    </Button>
                  )}
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-xl border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold"
                  >
                    <a
                      href={getWhatsAppUrl(
                        `Hello Haris, I'm interested in ${product.name}. I'd like to discuss a sales inquiry.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Sales Inquiry
                    </a>
                  </Button>
                </div>
              </motion.div>

              <ParallaxLayer intensity={12}>
                <motion.div
                  className="product-frame border-white/10 shadow-[0_0_50px_rgba(37,99,235,0.2)]"
                  initial={reduced ? false : { opacity: 0, scale: 0.96, x: 24 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.75, ease: ease.soft, delay: 0.2 }}
                >
                  <Image
                    src={product.coverImage}
                    alt={`${product.name} dashboard`}
                    width={1200}
                    height={750}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </motion.div>
              </ParallaxLayer>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="grid lg:grid-cols-2 gap-8">
              <AnimatedSection variant="fadeLeft">
                <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 h-full">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Business Problems It Solves
                  </h2>
                  <ul className="space-y-3">
                    {product.problemsSolved.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
              <AnimatedSection variant="fadeRight" delay={0.08}>
                <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 h-full">
                  <h2 className="text-2xl font-bold text-foreground mb-4">Business Benefits</h2>
                  <ul className="space-y-3">
                    {product.benefits.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            </div>

            <div>
              <AnimatedSection variant="fadeUp">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                  Application Screenshots
                </h2>
              </AnimatedSection>
              <StaggerContainer className="grid md:grid-cols-2 gap-6" speed="normal">
                {product.screenshots.map((shot) => (
                  <StaggerItem key={shot.src}>
                    <figure className="group space-y-3">
                      <div className="product-frame overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_20px_50px_rgba(8,20,38,0.22)]">
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          width={1200}
                          height={750}
                          className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="text-sm text-muted-foreground px-1">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <AnimatedSection variant="fadeLeft">
                <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-4">Key Capabilities</h2>
                  <ul className="grid sm:grid-cols-1 gap-2.5">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground/80">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
              <div className="space-y-8">
                <AnimatedSection variant="fadeRight">
                  <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Modules</h2>
                    <StaggerContainer className="flex flex-wrap gap-2" speed="fast">
                      {product.modules.map((module) => (
                        <StaggerItem key={module}>
                          <span className="rounded-full border border-border bg-soft px-3 py-1.5 text-sm font-medium transition-colors duration-200 hover:border-primary/30 hover:bg-primary/5">
                            {module}
                          </span>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </div>
                </AnimatedSection>
                {product.technologies.length > 0 && (
                  <AnimatedSection variant="fadeRight" delay={0.1}>
                    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                      <h2 className="text-2xl font-bold text-foreground mb-4">Technology</h2>
                      <div className="flex flex-wrap gap-2">
                        {product.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-primary/10 text-primary px-3 py-1.5 text-sm font-semibold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </AnimatedSection>
                )}
              </div>
            </div>

            <AnimatedSection variant="scaleIn">
              <div className="rounded-2xl bg-navy-section text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-accent/15" />
                <div className="relative">
                  <h2 className="text-2xl sm:text-3xl font-bold">Interested in {product.name}?</h2>
                  <p className="mt-2 text-white/65 max-w-xl">
                    Request a walkthrough, discuss customization, or talk about deploying this system
                    for your business.
                  </p>
                </div>
                <div className="relative flex flex-col sm:flex-row gap-3 shrink-0">
                  <Button asChild size="lg" className="rounded-xl font-semibold">
                    <Link href="/#contact">Discuss Your Project</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-xl border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold"
                  >
                    <a
                      href={getWhatsAppUrl(`Hello Haris, I'm interested in ${product.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </article>
    </PageTransition>
  )
}
