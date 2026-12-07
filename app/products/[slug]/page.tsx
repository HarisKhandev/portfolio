import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { ProductDetails } from "@/components/product-details"
import { BackToTop } from "@/components/back-to-top"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { getProductBySlug, products } from "@/data/products"
import { company } from "@/data/nexstack"

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) {
    return { title: "Product Not Found" }
  }

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | ${company.name}`,
      description: product.shortDescription,
      images: [{ url: product.coverImage }],
    },
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />
      <main>
        <ProductDetails product={product} />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  )
}
