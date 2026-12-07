const SITE_URL_FALLBACK = "https://portfolio-neon-eight-40.vercel.app"

/** Personal site identity (kept as `company` export for existing imports). */
export const company = {
  name: "Haris Khalid",
  shortName: "Haris",
  tagline: "Full-Stack Developer · Business Software",
  description:
    "I build POS systems, custom web apps, and digital tools that help businesses simplify operations, improve efficiency, and scale with confidence.",
  foundedYear: 2021,
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || SITE_URL_FALLBACK,
} as const

export const contact = {
  founderName: "Haris Khalid",
  founderTitle: "Full-Stack Developer & Software Solutions Consultant",
  email: "harisbinkhalid94@gmail.com",
  phone: "03324670161",
  phoneDisplay: "+92 332 4670161",
  whatsapp: "923324670161",
  location: "Lahore, Pakistan",
  social: {
    github: "https://github.com/HarisKhandev",
    linkedin: "https://linkedin.com/in/haris-khalid-81a1ba20b",
  },
} as const

export const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Products", href: "/#products" },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "Services", href: "/#services" },
  { label: "AI Workflow", href: "/#ai-workflow" },
  { label: "Industries", href: "/#industries" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const

export const primaryCta = {
  label: "Let's Discuss Your Project",
  href: "/#contact",
} as const

export const trustStrip = [
  { label: "Years of Experience", value: "5+" },
  { label: "Focus", value: "Business Software" },
  { label: "Core Stack", value: "React · Next.js · Node" },
  { label: "Delivery", value: "End-to-End Builds" },
] as const

export const founder = {
  name: contact.founderName,
  title: contact.founderTitle,
  image: "/haris-image.png",
  bio: "I am a software developer with over four years of experience building modern web applications, backend systems, APIs, and business-focused software. I help businesses turn operational challenges into efficient, scalable products — with clear communication and code I stand behind.",
  experience: {
    company: "Xeven Solutions",
    position: "Senior MERN Stack Developer",
    duration: "2021 – Present",
    summary: "Senior MERN Stack Developer, 2021 – Present",
  },
  technologies: [
    "React.js",
    "Next.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "Python",
    "MongoDB",
    "PostgreSQL",
    "REST APIs",
    "Real-Time Applications",
  ],
} as const

export const processSteps = [
  {
    step: "01",
    title: "Understand",
    description:
      "I learn your business requirements, workflows, and operational challenges before writing a single line of code.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "I define the architecture, feature roadmap, and implementation strategy aligned with your goals and timeline.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "I develop, test, and refine the solution with clear communication at every milestone.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "I deploy the product, train your team where needed, and provide ongoing technical support.",
  },
] as const

export const whyChooseUs = [
  {
    title: "Business-Focused Solutions",
    description:
      "Every system is designed around real operational needs — not generic templates.",
  },
  {
    title: "Scalable Architecture",
    description:
      "Built to grow with your business, from a single location to multi-branch operations.",
  },
  {
    title: "Modern Technology Stack",
    description:
      "Reliable web technologies that deliver speed, security, and long-term maintainability.",
  },
  {
    title: "Customized Development",
    description:
      "Features, workflows, and integrations tailored to how your business actually works.",
  },
  {
    title: "Direct Communication",
    description:
      "You work with me directly — clear updates, transparent timelines, and no agency runaround.",
  },
  {
    title: "Long-Term Technical Support",
    description:
      "Continued assistance after launch so your software stays stable as your needs evolve.",
  },
] as const

export const serviceOptions = [
  "POS Solutions",
  "Custom Software Development",
  "Web Application Development",
  "Mobile Application Development",
  "API & Backend Development",
  "Business Automation",
  "Other",
] as const

export function getWhatsAppUrl(message?: string) {
  const text =
    message ||
    "Hello Haris, I would like to discuss a software project."
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
}
