import type { Metadata } from "next"
import { Inter, Manrope } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { company, contact } from "@/data/nexstack"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.name} | ${company.tagline}`,
    template: `%s | ${company.name}`,
  },
  description:
    "Portfolio of Haris Khalid — full-stack developer building POS systems, custom software, web apps, and business automation with AI-assisted workflows and human-reviewed code.",
  keywords: [
    "Haris Khalid",
    "Full-Stack Developer",
    "POS Software Development",
    "Restaurant POS",
    "Custom Software Development",
    "Web Application Development",
    "Business Automation",
    "MERN Stack Developer",
    "Lahore",
  ],
  authors: [{ name: contact.founderName }],
  creator: company.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: company.url,
    siteName: company.name,
    title: `${company.name} | ${company.tagline}`,
    description: company.description,
    images: [
      {
        url: "/products/orbit-pos/dashboard.png",
        width: 1200,
        height: 750,
        alt: `${company.name} — business software dashboard`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} | ${company.tagline}`,
    description: company.description,
    images: ["/products/orbit-pos/dashboard.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: contact.founderName,
  jobTitle: contact.founderTitle,
  description: company.description,
  url: company.url,
  email: contact.email,
  telephone: contact.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  sameAs: [contact.social.github, contact.social.linkedin],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
