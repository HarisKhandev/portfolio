export type ProductStatus = "ready" | "coming-soon"

export type Product = {
  id: string
  slug: string
  name: string
  industry: string
  category: string
  shortDescription: string
  overview: string
  problemsSolved: string[]
  features: string[]
  modules: string[]
  benefits: string[]
  technologies: string[]
  screenshots: {
    src: string
    alt: string
    caption: string
  }[]
  coverImage: string
  liveDemoUrl: string
  status: ProductStatus
  featured: boolean
}

/**
 * Central product configuration.
 * Update liveDemoUrl when a product is deployed.
 * Leave liveDemoUrl empty to show "Coming Soon".
 */
export const products: Product[] = [
  {
    id: "orbit-pos",
    slug: "orbit-pos",
    name: "Orbit POS",
    industry: "Restaurants & Food Businesses",
    category: "Restaurant POS · Business OS",
    shortDescription:
      "A complete restaurant operating system for selling, preparing, stocking, dispatching, and reporting from a single connected workspace.",
    overview:
      "Orbit POS is a modern Business OS built for restaurants and food operations. It unifies the POS terminal, order management, kitchen workflow, inventory, purchasing, and management analytics — so teams sell, prepare, stock, and report from one system.",
    problemsSolved: [
      "Fragmented tools for POS, kitchen, and inventory create delays and errors.",
      "Multi-channel orders (dine-in, takeaway, delivery, online) are hard to track in one place.",
      "Stock levels, waste, and purchasing lack real-time visibility.",
      "Managers need clear sales and channel performance without manual reporting.",
    ],
    features: [
      "Touch-friendly POS terminal with menu search and barcode scanning",
      "Dine-in, takeaway, delivery, and online order channels",
      "Kanban-style order board with live status workflow",
      "Kitchen and kitchen progress tracking",
      "Table and floor-staff assignment",
      "Ingredient inventory with low / out-of-stock alerts",
      "Stock movement, stock lists, waste recording, and purchasing",
      "Menu, products, addons, and offers management",
      "Customer profiles and branch-level operations",
      "Manager dashboard with sales, orders, and revenue analytics",
    ],
    modules: [
      "Dashboard",
      "POS Terminal",
      "Orders",
      "Tables",
      "Kitchen",
      "Kitchen Progress",
      "Menu & Products",
      "Addons",
      "Offers",
      "Inventory",
      "Stock Movement",
      "Stock Lists",
      "Purchasing",
      "Customers",
    ],
    benefits: [
      "Run front-of-house and kitchen from one connected system",
      "Reduce stockouts with live inventory and waste tracking",
      "Handle multi-channel orders without switching tools",
      "Give managers clear visibility into sales and channel performance",
      "Scale from a single terminal to multi-branch restaurant operations",
    ],
    technologies: ["React", "Next.js", "Node.js", "Modern Web Stack"],
    screenshots: [
      {
        src: "/products/orbit-pos/landing.png",
        alt: "Orbit POS product landing page",
        caption: "Product overview — one system for sell, prepare, stock, and dispatch",
      },
      {
        src: "/products/orbit-pos/dashboard.png",
        alt: "Orbit POS manager dashboard",
        caption: "Manager dashboard with sales KPIs and revenue analytics",
      },
      {
        src: "/products/orbit-pos/terminal.jpg",
        alt: "Orbit POS restaurant terminal",
        caption: "POS terminal with menu grid and order checkout",
      },
      {
        src: "/products/orbit-pos/orders.png",
        alt: "Orbit POS orders board",
        caption: "Live orders board across dine-in, takeaway, delivery, and online",
      },
      {
        src: "/products/orbit-pos/inventory.png",
        alt: "Orbit POS inventory management",
        caption: "Ingredient inventory with stock status and supply tracking",
      },
    ],
    coverImage: "/products/orbit-pos/dashboard.png",
    liveDemoUrl: "",
    status: "ready",
    featured: true,
  },
]

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured)
}
