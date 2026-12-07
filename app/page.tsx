import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProductShowcase } from "@/components/product-showcase"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { ServicesSection } from "@/components/services-section"
import { AiWorkflowSection } from "@/components/ai-workflow-section"
import { IndustriesSection } from "@/components/industries-section"
import { FounderSection } from "@/components/founder-section"
import { DevelopmentProcess } from "@/components/development-process"
import { WhyChooseUs } from "@/components/why-choose-us"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/back-to-top"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { PageTransition } from "@/components/motion"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />
      <PageTransition>
        <main>
          <HeroSection />
          <ProductShowcase />
          <CaseStudiesSection />
          <ServicesSection />
          <AiWorkflowSection />
          <IndustriesSection />
          <FounderSection />
          <DevelopmentProcess />
          <WhyChooseUs />
          <ContactSection />
        </main>
      </PageTransition>
      <SiteFooter />
      <BackToTop />
    </div>
  )
}
