"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Layers } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { MagneticButton } from "@/components/motion"
import { company, navigation, primaryCta } from "@/data/nexstack"
import { ease } from "@/lib/motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export function Navbar() {
  const pathname = usePathname()
  const reduced = usePrefersReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)

      if (pathname !== "/") return

      const sectionIds = [
        "home",
        "products",
        "case-studies",
        "services",
        "ai-workflow",
        "industries",
        "about",
        "contact",
      ]
      const scrollPosition = window.scrollY + 120

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (!element) continue
        const top = element.offsetTop
        const bottom = top + element.offsetHeight
        if (scrollPosition >= top && scrollPosition < bottom) {
          setActiveSection(id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [pathname])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    if (href.startsWith("/#") && pathname === "/") {
      const id = href.slice(2)
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })
      }
    }
  }

  const isActive = (href: string) => {
    const id = href.replace("/#", "")
    if (pathname === "/") return activeSection === id
    if (href.includes("products") && pathname.startsWith("/products")) return true
    if (href.includes("case-studies") && pathname.startsWith("/case-studies")) return true
    return false
  }

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-[#081426]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/10"
          : "bg-[#081426]/70 backdrop-blur-md border-b border-white/5"
      }`}
      initial={reduced || !mounted ? false : { y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: ease.out }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[4.25rem]">
          <Link
            href="/#home"
            onClick={() => handleNavClick("/#home")}
            className="flex items-center gap-2.5 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/30 transition-transform duration-200 group-hover:scale-105">
              <Layers className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight text-white group-hover:text-accent transition-colors duration-200">
                {company.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-white/50">
                Portfolio
              </span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                data-active={isActive(item.href)}
                className={`nav-link-underline px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isActive(item.href)
                    ? "text-accent bg-white/5"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex">
            <MagneticButton strength={0.3}>
              <Button
                asChild
                className="rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/25 animate-glow-pulse"
              >
                <Link href={primaryCta.href} onClick={() => handleNavClick(primaryCta.href)}>
                  {primaryCta.label}
                </Link>
              </Button>
            </MagneticButton>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-white/80 hover:bg-white/10 transition-colors duration-200"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#081426]"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: ease.out }}
          >
            <div className="px-4 pb-4 pt-2 space-y-1">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={reduced ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.25 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                      isActive(item.href)
                        ? "text-accent bg-white/5"
                        : "text-white/75 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <Button
                asChild
                className="w-full mt-2 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold"
              >
                <Link href={primaryCta.href} onClick={() => handleNavClick(primaryCta.href)}>
                  {primaryCta.label}
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
