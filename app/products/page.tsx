import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { ProductCard } from "@/components/product-card"
import { BackToTop } from "@/components/back-to-top"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { PageTransition, StaggerContainer, StaggerItem, AnimatedSection } from "@/components/motion"
import { products } from "@/data/products"
import { company } from "@/data/nexstack"

export const metadata: Metadata = {
  title: "Products",
  description: `POS and business software products built by ${company.name}, including Orbit POS for restaurants and food businesses.`,
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />
      <PageTransition>
        <main className="pt-28 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp">
              <div className="max-w-3xl mb-12">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-3">
                  Products
                </p>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
                  Products I&apos;ve built
                </h1>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Purpose-built POS and business systems I designed and developed.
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
          </div>
        </main>
      </PageTransition>
      <SiteFooter />
      <BackToTop />
    </div>
  )
}
