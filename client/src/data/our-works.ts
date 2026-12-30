export interface OurWorksHeroTile {
  id: string;
  title: string;
  items: string[];
  highlighted?: boolean;
  href?: string;
}

export const OUR_WORKS_HERO_CONTENT = {
  titleLead: "Systems built for",
  titleAccent: "real operations.",
  subtitle:
    "A look at systems BelTech Solutions has delivered for businesses and institutions in Addis Ababa.",
  primaryCta: {
    label: "Request a consultation",
    href: "#",
  },
  secondaryCta: {
    label: "Book a call",
    href: "#",
  },
  tiles: [
    {
      id: "odoo",
      title: "Odoo",
      href: "#odoo-modular-suite",
      items: [
        "Modular CRM",
        "Approvals",
        "Stock alerts",
        "Multi-company workflows",
      ],
    },
    {
      id: "erpnext",
      title: "ERPNext",
      highlighted: true,
      href: "#erpnext-suite",
      items: [
        "Accounting and inventory",
        "HR and payroll",
        "Manufacturing",
        "Open source",
      ],
    },
    {
      id: "automation",
      title: "Automation",
      items: [
        "Automated approvals",
        "Automated reconciliations",
        "Automated notifications",
      ],
    },
    {
      id: "corporate-training",
      title: "Corporate training",
      items: [
        "Role-based ERP coaching",
        "Practice on your own system",
        "Support after go-live",
      ],
    },
  ] satisfies OurWorksHeroTile[],
};

export const OUR_WORKS_INTRO_CONTENT = {
  eyebrow: "Solutions Archive",
  title: "Projects we have delivered.",
  subtitle:
    "Jump directly to any flagship product or enterprise ERP specification.",
};

export interface OurWorksFeatureItem {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: "dollar" | "box" | "check-square" | "bar-chart" | "lock" | "external-link";
  href?: string;
}

export const OUR_WORKS_FEATURES_CONTENT: OurWorksFeatureItem[] = [
  {
    id: "tax-pension",
    title: "Ethiopian Tax & Pension Engine",
    description:
      "Automated income tax brackets, VAT, withholding tax, and 7% / 11% pension calculations built directly into payroll and accounting ledgers.",
    category: "Payroll & Finance",
    icon: "dollar",
    href: "https://beltechsolns.et/products/ethiopian-hrms",
  },
  {
    id: "multi-warehouse",
    title: "Multi-Warehouse Inventory",
    description:
      "Real-time stock tracking across branches, batch and expiry management, barcode scanning, and automated reorder rules.",
    category: "Supply Chain",
    icon: "box",
    href: "https://beltechsolns.et/",
  },
  {
    id: "approval-workflows",
    title: "Multi-Tier Approval Workflows",
    description:
      "Configurable sign-off chains for purchase orders, leave requests, expenses, and journal entries with full audit trails.",
    category: "Governance",
    icon: "check-square",
    href: "https://beltechsolns.et/",
  },
  {
    id: "executive-bi",
    title: "Executive BI & Reporting",
    description:
      "Live financial statements, profit-and-loss breakdowns, sales pipelines, and exportable compliance reports in one dashboard.",
    category: "Analytics",
    icon: "bar-chart",
  },
  {
    id: "rbac",
    title: "Role-Based Access Control",
    description:
      "Granular permissions per department, branch, and user role—ensuring staff only view and edit what they are authorized to handle.",
    category: "Security",
    icon: "lock",
  },
  {
    id: "api-hardware",
    title: "API & Hardware Integrations",
    description:
      "Seamless connectivity with ZKTeco biometric terminals, thermal receipt printers, Telebirr/Chapa payments, and third-party apps.",
    category: "Extensibility",
    icon: "external-link",
    href: "https://beltechsolns.et/services",
  },
];

export type PortfolioBadgeTone =
  | "green"
  | "blue"
  | "teal"
  | "amber"
  | "indigo";

export interface PortfolioCardItem {
  id: string;
  title: string;
  badge: string;
  badgeTone: PortfolioBadgeTone;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  visual:
    | {
        kind: "image";
        src: string;
        alt: string;
        width: number;
        height: number;
        className?: string;
      }
    | {
        kind: "banner";
        tone: "light-blue" | "dark-blue";
        pill: string;
        heading: string;
        subtext: string;
      };
}

export const OUR_WORKS_PORTFOLIO_HEADING = {
  eyebrow: "Projects & Solutions",
  description:
    "Explore our portfolio of delivered enterprise platforms, localized flagship products, and digital transformation initiatives across Ethiopia.",
};

export const OUR_WORKS_PORTFOLIO_ITEMS: PortfolioCardItem[] = [
  {
    id: "ethiopian-hrms",
    title: "Ethiopian HRMS Platform",
    badge: "Flagship Product · Pension Ready",
    badgeTone: "green",
    description:
      "Tailored workforce, leave, and payroll automation for 7%/11% Ethiopian pension compliance, tax brackets, and real-time ZKTeco biometric attendance sync.",
    ctaLabel: "View Project",
    ctaHref: "https://beltechsolns.et/products/ethiopian-hrms",
    visual: {
      kind: "image",
      src: "/images/our-works/ethiopian-hrms.png",
      alt: "Ethiopian HRMS on Odoo logo",
      width: 196,
      height: 152,
      className: "h-28 w-auto object-contain",
    },
  },
  {
    id: "carecentral",
    title: "CareCentral — Integrated Clinic & Hospital EMR System",
    badge: "Healthcare",
    badgeTone: "blue",
    description:
      "Unified electronic medical records, triage queue management, diagnostic lab ordering, batch-tracked pharmacy dispensing, and billing reconciliation.",
    ctaLabel: "View Project",
    ctaHref: "https://beltechsolns.et/products/carecentral",
    visual: {
      kind: "image",
      src: "/images/product-carecentral.jpg",
      alt: "CareCentral Healthcare Management System logo",
      width: 593,
      height: 146,
      className: "h-16 w-auto max-w-[260px] object-contain",
    },
  },
  {
    id: "school360",
    title: "School360 — End-to-End Academic Operations Platform",
    badge: "EdTech",
    badgeTone: "teal",
    description:
      "Comprehensive student information system (SIS), admissions, digital attendance, automated term fee invoicing, and parent-teacher communication portals.",
    ctaLabel: "View Project",
    ctaHref: "https://beltechsolns.et/products/school360",
    visual: {
      kind: "image",
      src: "/images/product-school360.jpg",
      alt: "School360 logo",
      width: 307,
      height: 259,
      className: "h-28 w-auto object-contain",
    },
  },
  {
    id: "yes-pos",
    title: "Yes POS — Offline-Resilient Retail Checkout & Multi-Branch POS",
    badge: "Retail & POS",
    badgeTone: "amber",
    description:
      "Uninterrupted point-of-sale system featuring offline queue buffering, barcode scanning, Telebirr/Chapa payment readiness, and shift reconciliation.",
    ctaLabel: "View Project",
    ctaHref: "https://beltechsolns.et/products/yes-pos",
    visual: {
      kind: "image",
      src: "/images/product-yespos.webp",
      alt: "Yes POS logo",
      width: 512,
      height: 512,
      className: "h-32 w-32 rounded-2xl object-cover",
    },
  },
  {
    id: "erpnext-suite",
    title: "ERPNext Suite — Full-Stack Enterprise ERP Implementation",
    badge: "Enterprise ERP",
    badgeTone: "blue",
    description:
      "Complete open-source enterprise resource planning for multi-warehouse inventory, procurement, double-entry accounting, and manufacturing workflows.",
    ctaLabel: "View Project",
    ctaHref: "https://frappe.io/erpnext",
    visual: {
      kind: "banner",
      tone: "light-blue",
      pill: "ERPNext",
      heading: "Open-Source ERP Enterprise",
      subtext: "Finance · Stock · Mfg",
    },
  },
  {
    id: "odoo-modular-suite",
    title: "Odoo Modular Suite — Composable Business Automation",
    badge: "Enterprise ERP",
    badgeTone: "indigo",
    description:
      "Phased rollout of modular business apps covering sales pipelines, CRM, multi-tier purchase approvals, POS, and localized inventory management.",
    ctaLabel: "View Project",
    ctaHref: "https://www.odoo.com/",
    visual: {
      kind: "banner",
      tone: "dark-blue",
      pill: "Odoo",
      heading: "Modular Business Solutions",
      subtext: "CRM · Sales · Approvals",
    },
  },
  {
    id: "diligent-trade",
    title: "Diligent Trade",
    badge: "Odoo ERP",
    badgeTone: "blue",
    description:
      "An import-export company running orders, inventory, and finance in one Odoo system.",
    ctaLabel: "Read the project",
    ctaHref: "https://diligentts.com/",
    visual: {
      kind: "image",
      src: "/images/our-works/diligent-trade.png",
      alt: "Diligent Trade Solutions logo",
      width: 240,
      height: 60,
      className: "h-16 w-auto max-w-[300px] object-contain",
    },
  },
  {
    id: "skillbridge",
    title: "SkillBridge Institute of Technology",
    badge: "Website",
    badgeTone: "teal",
    description:
      "A site where the institute presents its programs and prospective students can enquire.",
    ctaLabel: "Read the project",
    ctaHref: "https://skillbridgeiot.com/en",
    visual: {
      kind: "image",
      src: "/images/our-works/skillbridge.png",
      alt: "SkillBridge Institute of Technology logo",
      width: 240,
      height: 240,
      className: "h-32 w-auto object-contain",
    },
  },
  {
    id: "eyoha-digitals",
    title: "Eyoha Digitals",
    badge: "Website",
    badgeTone: "indigo",
    description:
      "A site for the studio's services, portfolio, and consultation requests.",
    ctaLabel: "Read the project",
    ctaHref: "https://beltechsolns.et/projects/eyoha-digitals",
    visual: {
      kind: "image",
      src: "/images/our-works/eyoha-digitals.png",
      alt: "Eyoha Digitals logo",
      width: 320,
      height: 150,
      className: "h-28 w-auto max-w-[300px] object-contain",
    },
  },
];

export const OUR_WORKS_MORE_LINKS_CONTENT = {
  title: "More of our work",
  description:
    "BelTech Solutions delivers localized enterprise platforms, API integrations, and digital transformation initiatives for organizations across Bole Sub-City, Addis Ababa and nationwide.",
  links: [
    {
      label: "Request company profile & case studies",
      href: "https://beltechsolns.et/solutions",
    },
    {
      label: "Custom Software & API Integration Projects",
      href: "https://beltechsolns.et/solutions",
    },
    {
      label: "Bilingual Amharic/English Corporate ERP Training",
      href: "https://beltechsolns.et/solutions",
    },
  ],
};
