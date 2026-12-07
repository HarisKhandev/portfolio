"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TiltCard } from "@/components/motion"
import type { Product } from "@/data/products"

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDemo =
    product.status !== "coming-soon" && Boolean(product.liveDemoUrl?.trim())
  const previewFeatures = product.features.slice(0, 4)
  const extraFeatures = product.features.slice(4, 6)

  return (
    <TiltCard maxTilt={6}>
      <article className="group product-card-glow relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[linear-gradient(135deg,rgba(37,99,235,0.12),transparent_40%,rgba(34,211,238,0.1))]" />

        <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1220]">
          <Image
            src={product.coverImage}
            alt={`${product.name} preview`}
            fill
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/70 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy">
            {product.category}
          </span>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        <div className="relative flex flex-1 flex-col p-6 space-y-4">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-foreground">{product.name}</h3>
            <p className="text-sm text-primary font-medium">{product.industry}</p>
            <p className="text-muted-foreground leading-relaxed">{product.shortDescription}</p>
          </div>

          <ul className="space-y-2">
            {previewFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {feature}
              </li>
            ))}
            {extraFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-foreground/80 max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:max-h-10 group-hover:opacity-100"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-2">
            <Button asChild className="rounded-xl font-semibold flex-1 group/btn">
              <Link href={`/products/${product.slug}`}>
                Explore Product
                <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Link>
            </Button>
            {hasDemo ? (
              <Button
                asChild
                variant="outline"
                className="rounded-xl font-semibold flex-1 border-primary/20 transition-all duration-200 hover:border-primary/40"
              >
                <a href={product.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                  Live Demo
                  <ExternalLink className="ml-1.5 h-4 w-4" />
                </a>
              </Button>
            ) : (
              <Button
                variant="outline"
                disabled
                className="rounded-xl font-semibold flex-1 border-border text-muted-foreground"
              >
                Coming Soon
              </Button>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  )
}
