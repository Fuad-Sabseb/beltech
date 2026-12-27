export const HERO_CONTENT = {
  title: "ERP that adapts to your business, not the other way around.",
  subtitle:
    "Odoo and ERPNext setup, training, and custom software, delivered by a local team.",
  primaryCta: {
    label: "Get Free Consultation",
    href: "#",
  },
  secondaryCta: {
    label: "Book A Call",
    href: "#",
  },
};

export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  /** Optional crop class to match Figma framing for uncropped source PNGs */
  imgClassName?: string;
}

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: "yassin-mohammed",
    name: "Yassin Mohammed Import and Export",
    src: "/images/clients/client-1.png",
    width: 209,
    height: 74,
    imgClassName: "scale-[1.35] object-center",
  },
  {
    id: "client-2",
    name: "Client partner",
    src: "/images/clients/client-2.png",
    width: 182,
    height: 65,
    imgClassName: "scale-[1.15] object-center",
  },
  {
    id: "wildan-transit",
    name: "Wildan Transit",
    src: "/images/clients/client-3.png",
    width: 77,
    height: 77,
  },
  {
    id: "g4-delivery",
    name: "G4 Delivery",
    src: "/images/clients/client-4.png",
    width: 109,
    height: 75,
    imgClassName: "scale-[1.25] object-center",
  },
  {
    id: "mm",
    name: "M&M",
    src: "/images/clients/client-5.png",
    width: 114,
    height: 55,
  },
  {
    id: "firma",
    name: "FIRMA",
    src: "/images/clients/client-6.png",
    width: 136,
    height: 49,
  },
  {
    id: "waliya-games",
    name: "Waliya Games",
    src: "/images/clients/client-7.png",
    width: 62,
    height: 57,
  },
  {
    id: "client-8",
    name: "Client partner",
    src: "/images/clients/client-8.png",
    width: 142,
    height: 34,
    imgClassName: "scale-[1.15] object-center",
  },
  {
    id: "client-9",
    name: "Client partner",
    src: "/images/clients/client-9.png",
    width: 67,
    height: 67,
  },
  {
    id: "client-10",
    name: "Client partner",
    src: "/images/clients/client-10.png",
    width: 64,
    height: 64,
  },
  {
    id: "client-11",
    name: "Client partner",
    src: "/images/clients/client-11.png",
    width: 84,
    height: 43,
    imgClassName: "scale-[1.2] object-center",
  },
];

export interface SolutionItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: "folder" | "cloud-upload" | "file-text" | "code";
}

export const SOLUTIONS_CONTENT = {
  eyebrow: "OUR SOLUTIONS",
  title:
    "ERP implementation, automation, and custom software for African businesses.",
  items: [
    {
      id: "erp-implementation",
      title: "ERP Implementation",
      description:
        "Odoo and ERPNext set up for finance, sales, HR, and operations.",
      href: "#",
      icon: "folder",
    },
    {
      id: "custom-software",
      title: "Custom Software Development",
      description:
        "Web and mobile tools for processes standard software can't handle.",
      href: "#",
      icon: "cloud-upload",
    },
    {
      id: "corporate-training",
      title: "Corporate Training",
      description:
        "Hands-on training so your team runs the system after go-live.",
      href: "#",
      icon: "file-text",
    },
    {
      id: "automation-integration",
      title: "Automation & Integration",
      description:
        "Workflows that remove manual work and connect your tools.",
      href: "#",
      icon: "code",
    },
  ] satisfies SolutionItem[],
};

export interface WhyPlatformTile {
  id: string;
  label: string;
  tone: "blue" | "white";
  column: 1 | 2 | 3;
  icon:
    | "check-circle"
    | "trending-up"
    | "file-text"
    | "users"
    | "book-open"
    | "layers"
    | "box"
    | "globe";
}

export const WHY_PLATFORM_CONTENT = {
  eyebrow: "WHY ODOO & ERPNEXT?",
  title: "The right platform for your stage.",
  description:
    "In today's fast-paced business environment, fragmented software leads to isolated data, inefficient workflows, and escalating operational costs. To scale successfully, modern enterprises need a unified digital core.",
  cta: {
    label: "Explore Services",
    href: "/services",
  },
  tiles: [
    {
      id: "all-in-one",
      label: "All In One",
      tone: "blue",
      column: 1,
      icon: "check-circle",
    },
    {
      id: "scalable-growth",
      label: "Scalable Growth",
      tone: "white",
      column: 1,
      icon: "trending-up",
    },
    {
      id: "business-suite",
      label: "Business Suite",
      tone: "blue",
      column: 1,
      icon: "file-text",
    },
    {
      id: "user-friendly",
      label: "User Friendly",
      tone: "blue",
      column: 2,
      icon: "users",
    },
    {
      id: "free-open-source",
      label: "Free and Open Source",
      tone: "white",
      column: 2,
      icon: "book-open",
    },
    {
      id: "modular-architecture",
      label: "Modular Architecture",
      tone: "blue",
      column: 3,
      icon: "layers",
    },
    {
      id: "modern-flexible",
      label: "Modern and Flexible",
      tone: "white",
      column: 3,
      icon: "box",
    },
    {
      id: "community",
      label: "Community",
      tone: "blue",
      column: 3,
      icon: "globe",
    },
  ] satisfies WhyPlatformTile[],
};

export interface PlatformFeatureItem {
  id: string;
  title: string;
  subtitle: string;
  icon: "layers" | "monitor" | "link";
}

export const ENTERPRISE_PLATFORMS_CONTENT = {
  eyebrow: "ENTERPRISE PLATFORMS",
  title: "Odoo or ERPNext — built for how you work.",
  subtitle:
    "We configure, deploy, and support the world's leading open-source enterprise solutions to match your scale.",
  coreErp: {
    brandLabel: "ERPNext",
    title: "Core ERP & Finance",
    description:
      "Accounting, inventory, sales, and purchasing unified in Odoo or ERPNext.",
    previewTitle: "Odoo & ERPNext",
    previewBadge: "Unified Stack",
    previewModules: [
      { label: "Accounting & Tax", active: true },
      { label: "Inventory & Warehouse", active: false },
      { label: "Sales & CRM", active: false },
      { label: "Purchasing & HR", active: false },
    ],
  },
  odooExperts: {
    brandLabel: "odoo",
    title: "ODOO Experts",
    description:
      "Approvals, stock alerts, and workflows across Odoo & Frappe.",
  },
  customSoftware: {
    title: "Custom Software",
    description:
      "Tailored apps, custom ERP modules, and seamless API integrations.",
    features: [
      {
        id: "custom-erp-modules",
        title: "Custom ERP Modules",
        subtitle: "Built for Odoo & ERPNext",
        icon: "layers",
      },
      {
        id: "bespoke-web-mobile",
        title: "Bespoke Web & Mobile",
        subtitle: "Portals & standalone apps",
        icon: "monitor",
      },
      {
        id: "api-third-party-sync",
        title: "API & Third-Party Sync",
        subtitle: "Payments, SMS & logistics",
        icon: "link",
      },
    ] satisfies PlatformFeatureItem[],
  },
};

export interface TrainingHighlight {
  id: string;
  label: string;
  tone: "light" | "blue";
  icon: "leaf-bolt" | "zap" | "folder";
}

export const CORPORATE_TRAINING_CONTENT = {
  eyebrow: "CORPORATE TRAINING",
  title: "Hands-on Training in English and Amharic for every team.",
  description:
    "Practical, role-based training in Odoo, ERPNext, Software Development, AI, Data Science, and Business Automation. Delivered in English and Amharic, using real business workflows and hands-on sessions.",
  cta: {
    label: "Explore Training",
    href: "#",
  },
  image: {
    src: "/images/corporate-training-session.webp",
    alt: "Corporate team participating in a hands-on ERP training workshop",
    width: 1169,
    height: 860,
  },
  highlights: [
    {
      id: "role-based-workshops",
      label: "Role-based workshops",
      tone: "light",
      icon: "leaf-bolt",
    },
    {
      id: "real-business-workflows",
      label: "Real business workflows",
      tone: "blue",
      icon: "zap",
    },
    {
      id: "erpnext-odoo-operations",
      label: "ERPNext and Odoo across operations",
      tone: "light",
      icon: "folder",
    },
  ] satisfies TrainingHighlight[],
};

export interface FlagshipProduct {
  id: string;
  category: string;
  title: string;
  description: string;
  href: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
  };
}

export const FLAGSHIP_PRODUCTS_CONTENT = {
  eyebrow: "OUR PRODUCTS",
  title: "Explore our flagship products.",
  subtitle:
    "Enterprise-grade software solutions tailored to streamline operations, drive growth, and transform your business.",
  cta: {
    label: "View all products",
    href: "#",
  },
  items: [
    {
      id: "ethiopian-hrms",
      category: "01 • HR & PAYROLL",
      title: "Ethiopian HRMS",
      description:
        "All-in-one Ethiopian HR & payroll, biometric integration, compliance, leaves, and loan management on cloud or on-premise.",
      href: "#",
    },
    {
      id: "yes-pos",
      category: "02 • RETAIL & RESTAURANT",
      title: "Yes POS",
      description:
        "Comprehensive cloud POS for modern businesses. Manage front-desk operations, orders, multi-store inventory, and payments.",
      href: "#",
      logo: {
        src: "/images/product-yespos.webp",
        alt: "Yes POS logo",
        width: 56,
        height: 56,
        className: "h-14 w-14 rounded-xl object-cover",
      },
    },
    {
      id: "carecentral",
      category: "03 • HEALTHCARE",
      title: "CareCentral",
      description:
        "Integrated healthcare ERP for hospital operations, electronic patient records, pharmacy, laboratory, and medical billing.",
      href: "#",
      logo: {
        src: "/images/product-carecentral.jpg",
        alt: "CareCentral logo",
        width: 140,
        height: 44,
        className: "h-11 w-auto object-contain",
      },
    },
    {
      id: "school360",
      category: "04 • EDUCATION",
      title: "School360",
      description:
        "Complete education ERP system managing student lifecycle, online admissions, fee collections, attendance, grading, and portals.",
      href: "#",
      logo: {
        src: "/images/product-school360.jpg",
        alt: "School360 logo",
        width: 88,
        height: 56,
        className: "h-14 w-auto object-contain",
      },
    },
  ] satisfies FlagshipProduct[],
};

export interface IndustryItem {
  id: "import" | "manufacturing" | "retail" | "logistics" | "construction";
  tabLabel: string;
  eyebrow: string;
  headline: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  icon: "globe" | "factory" | "shopping-cart" | "truck" | "building";
}

export const INDUSTRIES_CONTENT = {
  eyebrow: "INDUSTRIES WE SERVE",
  title: "Built around how your sector works.",
  subtitle:
    "Pick your industry to see how we set up the system. Every setup is adapted to your local operations and compliance needs.",
  moreLink: {
    label: "More.....",
    href: "#",
  },
};

export const INDUSTRIES_ITEMS: IndustryItem[] = [
  {
    id: "import",
    tabLabel: "Import, Export & Distribution",
    eyebrow: "IMPORT, EXPORT & DISTRIBUTION",
    headline: "Know where every shipment and every unit is.",
    description:
      "Track purchasing, stock, and shipments in one system, with landed costs and sales invoicing connected from order to delivery.",
    bullets: [
      "Purchasing, LC & supplier management",
      "Multi-warehouse & stock tracking",
      "Shipments, customs & landed cost calculation",
      "Batch/expiry tracking & wholesale invoicing",
    ],
    ctaLabel: "Explore Projects",
    ctaHref: "#",
    image: {
      src: "/images/industries/industry-import.webp",
      alt: "Container ship and global trade network for import, export, and distribution",
      width: 1200,
      height: 524,
    },
    icon: "globe",
  },
  {
    id: "manufacturing",
    tabLabel: "Manufacturing",
    eyebrow: "MANUFACTURING",
    headline: "Turn raw materials into finished goods with zero guesswork.",
    description:
      "Plan production schedules, monitor shop-floor progress, and calculate exact unit costs by linking inventory, BOMs, and accounting.",
    bullets: [
      "Bill of Materials (BOM) & recipe management",
      "Work orders, routing & production planning",
      "Raw material consumption & scrap tracking",
      "Automated cost-of-goods-sold (COGS) calculation",
    ],
    ctaLabel: "Explore Projects",
    ctaHref: "#",
    image: {
      src: "/images/industries/industry-manufacturing.webp",
      alt: "Modern industrial manufacturing facility floor",
      width: 1200,
      height: 725,
    },
    icon: "factory",
  },
  {
    id: "retail",
    tabLabel: "Retail & Supermarkets",
    eyebrow: "RETAIL & SUPERMARKETS",
    headline: "Keep shelves stocked and queues moving across every branch.",
    description:
      "Unify your cashiers, back-office inventory, and supplier reorders in real time—with fast checkout and accurate daily sales reports.",
    bullets: [
      "Fast POS checkout with barcode & receipt support",
      "Real-time multi-branch stock synchronization",
      "Automated reorder alerts & expiry date tracking",
      "Shift closing, cash control & VAT-ready reporting",
    ],
    ctaLabel: "Explore Projects",
    ctaHref: "#",
    image: {
      src: "/images/industries/industry-retail.webp",
      alt: "Stocked supermarket aisles",
      width: 1200,
      height: 676,
    },
    icon: "shopping-cart",
  },
  {
    id: "logistics",
    tabLabel: "Logistics & Transportation",
    eyebrow: "LOGISTICS & TRANSPORTATION",
    headline: "Move every fleet, load, and route on schedule.",
    description:
      "Connect dispatch, fleet maintenance, fuel tracking, and client billing in one system so you know the exact cost and status of every trip.",
    bullets: [
      "Fleet, driver & route dispatch scheduling",
      "Fuel consumption, maintenance & odometer tracking",
      "Shipment tracking, waybills & proof of delivery (POD)",
      "Automated freight invoicing & per-trip profitability",
    ],
    ctaLabel: "Explore Projects",
    ctaHref: "#",
    image: {
      src: "/images/industries/industry-logistics.webp",
      alt: "Commercial freight trucks parked at a logistics yard",
      width: 1200,
      height: 744,
    },
    icon: "truck",
  },
  {
    id: "construction",
    tabLabel: "Construction & Real Estate",
    eyebrow: "CONSTRUCTION & REAL ESTATE",
    headline: "Control project budgets before they go over cost.",
    description:
      "Connect BOQs, site material requests, subcontractor billing, and unit sales into one real-time financial view.",
    bullets: [
      "BOQ management & project cost tracking",
      "Site material requests & equipment tracking",
      "Subcontractor milestones & progress billing",
      "Property unit inventory, leases & installment schedules",
    ],
    ctaLabel: "Explore Projects",
    ctaHref: "#",
    image: {
      src: "/images/industries/industry-construction.webp",
      alt: "Multi-story construction site with tower cranes",
      width: 1200,
      height: 725,
    },
    icon: "building",
  },
];
