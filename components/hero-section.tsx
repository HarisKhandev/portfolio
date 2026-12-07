"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, MessageSquare, MonitorSmartphone, BarChart3, Cpu } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import {
  AnimatedGradient,
  FloatingElement,
  GlowOrb,
  LineReveal,
  MagneticButton,
  ParallaxLayer,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion"
import { company, trustStrip } from "@/data/nexstack"
import { ease } from "@/lib/motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export function HeroSection() {
  const reduced = usePrefersReducedMotion()

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-mesh-navy text-white pt-24 pb-16 lg:pt-32 lg:pb-20"
    >
      <AnimatedGradient />

      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none animate-grid-pulse"
        aria-hidden
      />

      <GlowOrb className="-left-16 top-24" color="primary" size="lg" delay={0} />
      <GlowOrb className="right-0 top-10" color="accent" size="md" delay={1.5} />
      <GlowOrb className="bottom-0 left-1/3" color="cyan" size="sm" delay={0.8} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-accent"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: ease.out }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-glow-pulse" />
              {company.name}
            </motion.div>

            <div className="space-y-5">
              <LineReveal
                as="h1"
                className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight"
                delay={0.12}
                lines={[
                  "I build smart software",
                  <span key="grad" className="text-gradient">
                    for real businesses.
                  </span>,
                ]}
              />

              <motion.p
                className="text-lg text-white/70 leading-relaxed max-w-xl"
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: ease.out, delay: 0.45 }}
              >
                {company.description}
              </motion.p>

              <motion.p
                className="text-base text-white/60 leading-relaxed max-w-xl"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: ease.out, delay: 0.55 }}
              >
                I build business software with AI-assisted workflows and human-reviewed code.
              </motion.p>

              <motion.p
                className="text-sm font-medium tracking-wide text-white/45 uppercase"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.65 }}
              >
                {company.tagline}
              </motion.p>
            </div>

            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: ease.out, delay: 0.7 }}
            >
              <MagneticButton>
                <Button
                  asChild
                  size="lg"
                  className="rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold px-7 h-12 shadow-lg shadow-primary/30 animate-glow-pulse transition-transform duration-200 hover:scale-[1.02]"
                >
                  <Link href="/#products">
                    View my products
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-xl border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white h-12 px-7 font-semibold transition-all duration-200"
                >
                  <Link href="/#case-studies">See case studies</Link>
                </Button>
              </MagneticButton>
              <MagneticButton strength={0.2}>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-xl border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white h-12 px-7 font-semibold transition-all duration-200"
                >
                  <Link href="/#contact">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Discuss Your Project
                  </Link>
                </Button>
              </MagneticButton>
            </motion.div>
          </div>

          <ParallaxLayer className="relative" intensity={14}>
            <motion.div
              className="relative"
              initial={reduced ? false : { opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: ease.soft, delay: 0.25 }}
            >
              <div className="absolute -inset-6 bg-gradient-to-br from-primary/30 via-transparent to-accent/20 blur-3xl rounded-full" />
              <div className="relative product-frame border-white/10 ring-1 ring-white/10 shadow-[0_0_60px_rgba(37,99,235,0.25)]">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-10" />
                <Image
                  src="/products/orbit-pos/dashboard.png"
                  alt="Business software dashboard preview from my work"
                  width={1200}
                  height={750}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <FloatingElement
                className="absolute -left-3 bottom-10 hidden sm:flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1220]/95 px-3 py-2.5 shadow-xl"
                amplitude={8}
                duration={4.5}
              >
                <MonitorSmartphone className="h-4 w-4 text-accent" />
                <span className="text-xs font-medium text-white/85">POS Systems</span>
              </FloatingElement>

              <FloatingElement
                className="absolute -right-2 top-16 hidden sm:flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1220]/95 px-3 py-2.5 shadow-xl"
                amplitude={10}
                duration={5.2}
                delay={0.6}
              >
                <BarChart3 className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium text-white/85">Business Analytics</span>
              </FloatingElement>

              <FloatingElement
                className="absolute right-8 -bottom-4 hidden md:flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1220]/95 px-3 py-2.5 shadow-xl"
                amplitude={7}
                duration={4.8}
                delay={1.2}
              >
                <Cpu className="h-4 w-4 text-cyan-300" />
                <span className="text-xs font-medium text-white/85">Custom Software</span>
              </FloatingElement>
            </motion.div>
          </ParallaxLayer>
        </div>

        <StaggerContainer className="mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4" speed="fast">
          {trustStrip.map((item) => (
            <StaggerItem key={item.label}>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 hover:border-accent/30">
                <p className="text-xl lg:text-2xl font-bold text-white">{item.value}</p>
                <p className="text-xs lg:text-sm text-white/50 mt-1">{item.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
