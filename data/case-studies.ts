export type CaseStudyAiUsage = {
  usedFor: string
  impact: string
}

export type CaseStudy = {
  slug: string
  name: string
  category: string
  role: string
  problem: string
  whatIBuilt: string[]
  stack: string[]
  aiUsage: CaseStudyAiUsage[]
  aiCorrections?: string
  /** TODO — leave empty and hide in UI until filled */
  outcome?: string
  liveUrl?: string
  /** Prefer this over liveUrl for product pages (e.g. Orbit POS) */
  productPath?: string
  images?: string[]
  featured: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "orbit-pos",
    name: "Orbit POS",
    category: "Restaurant POS / Business OS",
    role: "Product design and full-stack development",
    problem:
      "Restaurants juggle separate tools for billing, kitchen, stock and reporting, which causes delays, errors and no real-time visibility.",
    whatIBuilt: [
      "Touch-friendly POS terminal with menu search and barcode scanning",
      "Multi-channel order board (dine-in, takeaway, delivery, online) with live status workflow",
      "Kitchen and kitchen-progress tracking",
      "Ingredient inventory with low/out-of-stock alerts, stock movement, waste and purchasing",
      "Manager dashboard with sales, orders and revenue analytics",
    ],
    stack: ["React", "Next.js", "Node.js"],
    aiUsage: [
      {
        usedFor: "Modelling inventory, orders and stock-movement data structures",
        impact: "Reached a solid schema faster and caught missing relations early",
      },
      {
        usedFor: "Generating repetitive UI (tables, forms, filters) for the 14 modules",
        impact: "Consistent screens and more time on workflow logic",
      },
      {
        usedFor: "Reviewing order status transitions and edge cases",
        impact: "Fewer broken states in the order board",
      },
    ],
    aiCorrections:
      "AI suggestions for stock deduction logic ignored waste and partial orders, so I rewrote that flow by hand and tested it against real scenarios.",
    outcome: "", // TODO
    productPath: "/products/orbit-pos",
    featured: true,
  },
  {
    slug: "lms-platform",
    name: "Learning Management System",
    category: "EdTech",
    role: "Full-stack developer",
    problem:
      "Institutes need one place to run courses, enrolments, learner progress and payments.",
    whatIBuilt: [
      "Course catalogue and enrolment flow",
      "Learner progress tracking",
      "Instructor dashboards",
      "Online payment integration",
    ],
    stack: ["Next.js", "Stripe", "PostgreSQL"],
    aiUsage: [
      {
        usedFor: "Drafting database schema for courses, lessons, enrolments and progress",
        impact: "Quicker iteration on the data model",
      },
      {
        usedFor: "Scaffolding dashboard components and API routes",
        impact: "Less boilerplate, more time on payment and access rules",
      },
      {
        usedFor: "Reviewing payment webhook handling",
        impact: "Extra check on failure and retry cases",
      },
    ],
    aiCorrections:
      "Generated payment code was only used as a starting point. Webhook verification and access rules were checked and tightened manually.",
    outcome: "", // TODO
    liveUrl: "https://awfera.com/",
    featured: true,
  },
  {
    slug: "online-prescription",
    name: "Online Prescription System",
    category: "HealthTech",
    role: "Full-stack developer",
    problem:
      "Doctors need a fast, structured way to record patient details and vitals and issue prescriptions without paperwork.",
    whatIBuilt: [
      "Patient records and vitals capture",
      "Prescription generation",
      "Doctor-facing dashboard",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL"],
    aiUsage: [
      {
        usedFor: "Structuring forms and validation for patient and vitals data",
        impact: "Consistent, safer input handling",
      },
      {
        usedFor: "Drafting prescription layout and print/PDF output",
        impact: "Faster iteration on the document format",
      },
    ],
    aiCorrections:
      "Medical data handling, access control and validation rules were designed and verified manually.",
    outcome: "", // TODO
    liveUrl: "https://med-rx-online.vercel.app/",
    featured: true,
  },
  {
    slug: "telemedicine-platform",
    name: "Telemedicine Platform",
    category: "HealthTech",
    role: "Frontend and real-time features developer",
    problem:
      "Patients and doctors need remote consultations with video, chat and digital prescriptions in one flow.",
    whatIBuilt: ["Video consultations", "Real-time chat", "Digital prescriptions"],
    stack: ["React", "Vonage", "Socket.io"],
    aiUsage: [
      {
        usedFor: "Understanding and wiring SDK and socket event flows",
        impact: "Shorter ramp-up on real-time integrations",
      },
      {
        usedFor: "Debugging connection and state-sync issues",
        impact: "Quicker root-cause hunting",
      },
    ],
    aiCorrections:
      "Connection-recovery and session edge cases needed manual testing across devices.",
    outcome: "", // TODO
    featured: false,
  },
  {
    slug: "social-media-platform",
    name: "Social Media Posting Platform",
    category: "SaaS",
    role: "Frontend developer",
    problem:
      "Teams need to create, schedule and publish posts across channels from one place.",
    whatIBuilt: [
      "Post creation and scheduling",
      "Multi-channel publishing",
      "Content management UI",
    ],
    stack: ["React", ".NET", "Bootstrap"],
    aiUsage: [
      {
        usedFor: "Building scheduling and calendar UI components",
        impact: "Faster UI delivery",
      },
      {
        usedFor: "Explaining and mapping .NET API contracts to the frontend",
        impact: "Fewer integration mismatches",
      },
    ],
    outcome: "", // TODO
    featured: false,
  },
  {
    slug: "logistics-website",
    name: "Logistics Business Website",
    category: "Corporate Website",
    role: "Full-stack developer",
    problem:
      "A logistics company needed a professional web presence with service pages and a working enquiry flow.",
    whatIBuilt: [
      "Service and shipment solution pages",
      "Contact and enquiry integration via email",
      "Responsive, SEO-friendly layout",
    ],
    stack: ["Next.js", "Tailwind CSS", "NodeMailer"],
    aiUsage: [
      {
        usedFor: "Drafting page copy structure and metadata",
        impact: "Quicker content and SEO setup",
      },
      {
        usedFor: "Responsive layout tweaks and form handling",
        impact: "Faster polish",
      },
    ],
    outcome: "", // TODO
    liveUrl: "https://www.lmkgbusinesssolutions.com/",
    featured: false,
  },
]

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug)
}

export function getFeaturedCaseStudies() {
  return caseStudies.filter((study) => study.featured)
}

/** True when outcome is filled with real content (not empty / TODO). */
export function hasOutcome(study: CaseStudy) {
  const value = study.outcome?.trim()
  if (!value) return false
  if (/^TODO\b/i.test(value)) return false
  return true
}

