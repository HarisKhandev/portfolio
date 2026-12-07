import type { LucideIcon } from "lucide-react"
import {
  MonitorSmartphone,
  Code2,
  Globe,
  Server,
  Workflow,
  UtensilsCrossed,
  Pill,
  ShoppingCart,
  Receipt,
  Boxes,
  Package,
  BarChart3,
  LayoutDashboard,
  Smartphone,
  Database,
  Plug,
  Cloud,
} from "lucide-react"

export type ServiceItem = {
  title: string
  description: string
  icon: LucideIcon
}

export type ServiceCategory = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  items: ServiceItem[]
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "pos",
    title: "POS & Business Management Solutions",
    description:
      "Ready-to-adapt POS and operations systems that help you sell faster, track stock accurately, and understand your business performance.",
    icon: MonitorSmartphone,
    items: [
      {
        title: "Restaurant POS Systems",
        description: "Order, kitchen, table, and inventory workflows for food businesses.",
        icon: UtensilsCrossed,
      },
      {
        title: "Pharmacy POS Systems",
        description: "Billing and inventory tools designed around pharmacy operations.",
        icon: Pill,
      },
      {
        title: "Retail & Supermarket POS",
        description: "Checkout, stock, and reporting for retail and grocery businesses.",
        icon: ShoppingCart,
      },
      {
        title: "Billing and Invoicing Systems",
        description: "Clean invoicing and payment flows that reduce manual work.",
        icon: Receipt,
      },
      {
        title: "Inventory Management",
        description: "Track stock levels, movements, and low-stock alerts in real time.",
        icon: Boxes,
      },
      {
        title: "Purchase and Stock Management",
        description: "Manage purchasing, suppliers, and replenishment with clarity.",
        icon: Package,
      },
      {
        title: "Business Reporting and Analytics",
        description: "Sales, order, and performance insights your team can act on.",
        icon: BarChart3,
      },
    ],
  },
  {
    id: "custom-software",
    title: "Custom Software Development",
    description:
      "Purpose-built applications that match your processes — from internal tools to customer-facing platforms.",
    icon: Code2,
    items: [
      {
        title: "Custom Web Applications",
        description: "Web systems tailored to your teams, clients, and workflows.",
        icon: Globe,
      },
      {
        title: "SaaS Product Development",
        description: "Multi-tenant products designed for growth and recurring use.",
        icon: Cloud,
      },
      {
        title: "Business Management Systems",
        description: "Centralize operations, records, and day-to-day decision making.",
        icon: LayoutDashboard,
      },
      {
        title: "CRM and ERP Solutions",
        description: "Customer and resource systems that keep departments aligned.",
        icon: Workflow,
      },
      {
        title: "Admin Dashboards",
        description: "Clear control panels for monitoring activity and performance.",
        icon: LayoutDashboard,
      },
      {
        title: "Workflow Management Systems",
        description: "Automate handoffs and approvals across your organization.",
        icon: Workflow,
      },
    ],
  },
  {
    id: "web-mobile",
    title: "Web & Mobile Application Development",
    description:
      "Modern, responsive applications that feel fast on desktop and mobile — built for real users.",
    icon: Globe,
    items: [
      {
        title: "React Development",
        description: "Interactive interfaces with a maintainable component architecture.",
        icon: Code2,
      },
      {
        title: "Next.js Development",
        description: "SEO-friendly, high-performance web apps ready for production.",
        icon: Globe,
      },
      {
        title: "Responsive Web Applications",
        description: "Layouts that work cleanly across phones, tablets, and desktops.",
        icon: MonitorSmartphone,
      },
      {
        title: "Mobile Application Development",
        description: "Mobile-ready experiences that keep your business accessible on the go.",
        icon: Smartphone,
      },
      {
        title: "Progressive Web Applications",
        description: "App-like web experiences with offline-friendly capabilities where needed.",
        icon: Smartphone,
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & API Development",
    description:
      "Solid APIs and data architecture that keep your applications secure, fast, and reliable.",
    icon: Server,
    items: [
      {
        title: "Node.js and Express",
        description: "Scalable server applications and API layers for modern products.",
        icon: Server,
      },
      {
        title: "Python and FastAPI",
        description: "High-performance APIs for data-driven and automation-heavy systems.",
        icon: Code2,
      },
      {
        title: "REST API Development",
        description: "Clean, documented endpoints for web, mobile, and third-party clients.",
        icon: Plug,
      },
      {
        title: "Database Architecture",
        description: "Structured data models using MongoDB, PostgreSQL, or MySQL.",
        icon: Database,
      },
      {
        title: "Third-Party API Integrations",
        description: "Connect payments, messaging, logistics, and other business services.",
        icon: Plug,
      },
      {
        title: "Real-Time Applications",
        description: "Live updates for orders, messaging, and operational dashboards.",
        icon: Workflow,
      },
    ],
  },
  {
    id: "automation",
    title: "Business Automation & Integrations",
    description:
      "Connect your tools and automate repetitive work so your team can focus on growth.",
    icon: Workflow,
    items: [
      {
        title: "Payment Gateway Integrations",
        description: "Secure checkout and payment flows connected to your systems.",
        icon: Receipt,
      },
      {
        title: "Business Workflow Automation",
        description: "Reduce manual steps across sales, inventory, and operations.",
        icon: Workflow,
      },
      {
        title: "System Integrations",
        description: "Link existing software so data moves without duplicate entry.",
        icon: Plug,
      },
      {
        title: "Cloud-Based Solutions",
        description: "Deploy and scale applications with reliable cloud hosting.",
        icon: Cloud,
      },
      {
        title: "Reporting and Analytics",
        description: "Automated reports that help owners and managers decide faster.",
        icon: BarChart3,
      },
    ],
  },
]

export const industries = [
  {
    id: "restaurants",
    title: "Restaurants & Food Businesses",
    description:
      "From dine-in and takeaway to kitchen and inventory — streamline every step with systems like Orbit POS.",
    relatedProductSlug: "orbit-pos",
    icon: UtensilsCrossed,
  },
  {
    id: "pharmacies",
    title: "Pharmacies & Healthcare Businesses",
    description:
      "Improve billing accuracy, stock control, and day-to-day pharmacy operations with purpose-built software.",
    relatedProductSlug: null,
    icon: Pill,
  },
  {
    id: "retail",
    title: "Retail & Supermarkets",
    description:
      "Speed up checkout, manage inventory, and keep multi-location retail operations under control.",
    relatedProductSlug: null,
    icon: ShoppingCart,
  },
  {
    id: "startups",
    title: "Startups & Growing Businesses",
    description:
      "Launch custom web products, SaaS platforms, and internal tools that grow with your team.",
    relatedProductSlug: null,
    icon: Code2,
  },
  {
    id: "corporate",
    title: "Corporate & Enterprise Operations",
    description:
      "Build dashboards, workflow systems, and integrations that bring clarity to complex operations.",
    relatedProductSlug: null,
    icon: LayoutDashboard,
  },
] as const
