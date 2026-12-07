import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/back-to-top"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { PageTransition } from "@/components/motion"
import { caseStudies } from "@/data/case-studies"
import { company } from "@/data/nexstack"

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Selected software projects from Haris Khalid — with honest notes on how AI assisted development and where human review stayed in charge.",
  openGraph: {
    title: `Case Studies | ${company.name}`,
    description:
      "Selected software projects with notes on AI-assisted workflows and human-reviewed delivery.",
    url: `${company.url}/case-studies`,
  },
}

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />
      <PageTransition>
        <main>
          <section className="relative bg-mesh-navy text-white pt-28 pb-16 overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
              aria-hidden
            />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent mb-3">
                  Case Studies
                </p>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Selected work</h1>
                <p className="mt-4 text-lg text-white/70 leading-relaxed">
                  Projects across POS, EdTech, HealthTech and SaaS — including how AI helped and
                  where I stepped in.
                </p>
              </div>
            </div>
          </section>

          <section className="py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
                {caseStudies.map((study) => (
                  <article
                    key={study.slug}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/30"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex rounded-full border border-border bg-soft px-2.5 py-1 text-xs font-semibold text-primary">
                        {study.category}
                      </span>
                      {study.featured && (
                        <span className="inline-flex rounded-full bg-navy/5 px-2.5 py-1 text-xs font-semibold text-navy">
                          Featured
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-foreground">{study.name}</h2>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">{study.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {study.problem}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {study.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-soft px-2 py-0.5 text-xs font-medium text-foreground/80"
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
                ))}
              </div>
            </div>
          </section>
        </main>
      </PageTransition>
      <SiteFooter />
      <BackToTop />
    </div>
  )
}
