"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/motion"
import { getFeaturedProducts } from "@/data/products"

export function ProductShowcase() {
  const products = getFeaturedProducts()

  return (
    <section id="products" className="relative py-20 lg:py-24 bg-soft-section overflow-hidden">
      <div
        className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-primary/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl mb-12 lg:mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              Products I&apos;ve Built
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              POS systems built for real operations
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Software I designed and developed — focused on how restaurants and growing
              businesses actually work day to day.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid gap-8 lg:grid-cols-1 max-w-4xl" speed="normal">
          {products.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection variant="fadeUp" delay={0.15} className="mt-10">
          <Link
            href="/products"
            className="group inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
          >
            View all products
            <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
