"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, Phone, MapPin, Layers } from "lucide-react"
import { AnimatedSection } from "@/components/motion"
import { company, contact, navigation } from "@/data/nexstack"

const serviceLinks = [
  { label: "POS Solutions", href: "/#services" },
  { label: "Custom Software", href: "/#services" },
  { label: "Web & Mobile Apps", href: "/#services" },
  { label: "Business Automation", href: "/#services" },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-section text-white border-t border-white/10 relative overflow-hidden">
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-primary/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-10 top-10 h-32 w-32 rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <AnimatedSection variant="fadeUp">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4 lg:col-span-1">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent animate-glow-pulse">
                  <Layers className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold">{company.name}</p>
                  <p className="text-sm text-white/55">{company.tagline}</p>
                </div>
              </div>
              <p className="text-sm text-white/60 leading-relaxed max-w-xs">
                Personal portfolio of a full-stack developer building POS systems,
                custom software, and digital tools for restaurants, pharmacies,
                retail, startups, and growing businesses.
              </p>
              <div className="flex gap-3">
                {[
                  { href: contact.social.github, icon: Github, label: "GitHub" },
                  { href: contact.social.linkedin, icon: Linkedin, label: "LinkedIn" },
                  { href: `mailto:${contact.email}`, icon: Mail, label: "Email" },
                ].map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="p-2 rounded-lg bg-white/5 text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-accent hover:scale-110 hover:shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                      aria-label={social.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2.5">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/60 hover:text-accent transition-colors duration-200 inline-flex"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-white">Services</h3>
              <ul className="space-y-2.5">
                {serviceLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/60 hover:text-accent transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-white">Contact</h3>
              <ul className="space-y-3 text-sm text-white/60">
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                  <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors duration-200">
                    {contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                  <a href={`tel:${contact.phone}`} className="hover:text-white transition-colors duration-200">
                    {contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                  <span>{contact.location}</span>
                </li>
              </ul>
            </div>
          </div>
        </AnimatedSection>

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-sm text-white/45">
          © {year} {company.name}. Personal portfolio.
        </div>
      </div>
    </footer>
  )
}
