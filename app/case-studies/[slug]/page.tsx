import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { CaseStudyDetails } from "@/components/case-study-details"
import { BackToTop } from "@/components/back-to-top"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies"
import { company } from "@/data/nexstack"

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) {
    return { title: "Case Study Not Found" }
  }

  const description = study.problem
  const ogImages = study.images?.length
    ? study.images.map((url) => ({ url }))
    : undefined

  return {
    title: study.name,
    description,
    openGraph: {
      title: `${study.name} | ${company.name}`,
      description,
      url: `${company.url}/case-studies/${study.slug}`,
      ...(ogImages ? { images: ogImages } : {}),
    },
  }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)

  if (!study) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />
      <main>
        <CaseStudyDetails study={study} />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  )
}
