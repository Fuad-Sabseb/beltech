export interface IndustriesHeroDeckCard {
  id: string;
  title: string;
  subtitle: string;
  tone: "white" | "gradient-blue" | "glass-blue" | "ice-blue" | "solid-blue";
}

export const INDUSTRIES_HERO_CONTENT = {
  titleAccent: "ERPNext & Odoo shaped around",
  titleRest: "your industry.",
  subtitleLine1:
    "From stock-intensive retail to patient records and school administration,",
  subtitleLine2: "we configure ERP around the way your industry operates.",
  primaryCta: {
    label: "Request a consultation",
    href: "#",
  },
  secondaryCta: {
    label: "Get a Demo",
    href: "#",
  },
  deckCards: [
    {
      id: "retail",
      title: "Retail",
      subtitle: "Barcode scanning",
      tone: "white",
    },
    {
      id: "manufacturing",
      title: "Manufacturing",
      subtitle: "Production orders",
      tone: "gradient-blue",
    },
    {
      id: "healthcare",
      title: "Healthcare",
      subtitle: "Patient records",
      tone: "glass-blue",
    },
    {
      id: "education",
      title: "Education",
      subtitle: "Fee management",
      tone: "ice-blue",
    },
    {
      id: "import-export",
      title: "Import-export",
      subtitle: "Landed cost",
      tone: "white",
    },
    {
      id: "professional",
      title: "Professional",
      subtitle: "Time tracking",
      tone: "solid-blue",
    },
  ] satisfies IndustriesHeroDeckCard[],
};

export interface IndustrySectorCard {
  id: string;
  title: string;
  image: string;
  tone: "ice" | "sky" | "primary" | "ocean" | "white";
  showArrow?: boolean;
  category?: string;
  popupDescription: string | null;
  popupChecklist: string[];
}

export const INDUSTRIES_GRID_CONTENT = {
  title: "Industries we serve",
  subtitle:
    "Every industry setup includes role-based training and support in English and Amharic.",
  ctaLabel: "Request ERP Demo",
  ctaHref: "#",
  items: [
    {
      id: "retail-distribution",
      title: "Retail and Distribution",
      image: "/images/industries/sector-retail.jpg",
      tone: "ice",
      category: "Commerce & Retail",
      popupDescription:
        "Connect every storefront, cashier, and warehouse across Ethiopia with centralized pricing and instant stock visibility.",
      popupChecklist: [
        "Multi-branch POS",
        "Barcode inventory + automated stock alerts",
        "Real-time sales dashboards",
      ],
    },
    {
      id: "manufacturing-import-export",
      title: "Manufacturing and import-export",
      image: "/images/industries/sector-manufacturing.jpg",
      tone: "sky",
      // TODO: Add popup category, description, and 3 checklist items from design
      popupDescription: null,
      popupChecklist: [],
    },
    {
      id: "healthcare",
      title: "Healthcare",
      image: "/images/industries/sector-healthcare.jpg",
      tone: "primary",
      // TODO: Add popup category, description, and 3 checklist items from design
      popupDescription: null,
      popupChecklist: [],
    },
    {
      id: "education",
      title: "Education",
      image: "/images/industries/sector-education.jpg",
      tone: "ocean",
      // TODO: Add popup category, description, and 3 checklist items from design
      popupDescription: null,
      popupChecklist: [],
    },
    {
      id: "logistics-transport",
      title: "Logistics & Transport",
      image: "/images/industries/sector-logistics.jpg",
      tone: "white",
      // TODO: Add popup category, description, and 3 checklist items from design
      popupDescription: null,
      popupChecklist: [],
    },
    {
      id: "ngo",
      title: "NGO",
      image: "/images/industries/sector-ngo.jpg",
      tone: "ice",
      showArrow: true,
      // TODO: Add popup category, description, and 3 checklist items from design
      popupDescription: null,
      popupChecklist: [],
    },
    {
      id: "agriculture",
      title: "Agriculture",
      image: "/images/industries/sector-agriculture.jpg",
      tone: "ocean",
      showArrow: true,
      // TODO: Add popup category, description, and 3 checklist items from design
      popupDescription: null,
      popupChecklist: [],
    },
    {
      id: "food-beverage",
      title: "Food and Beverage",
      image: "/images/industries/sector-food-beverage.jpg",
      tone: "primary",
      showArrow: true,
      // TODO: Add popup category, description, and 3 checklist items from design
      popupDescription: null,
      popupChecklist: [],
    },
    {
      id: "hospitality",
      title: "Hospitality",
      image: "/images/industries/sector-hospitality.jpg",
      tone: "ocean",
      showArrow: true,
      // TODO: Add popup category, description, and 3 checklist items from design
      popupDescription: null,
      popupChecklist: [],
    },
    {
      id: "real-estate-property",
      title: "Real Estate & Property",
      image: "/images/industries/sector-real-estate.jpg",
      tone: "ice",
      showArrow: true,
      // TODO: Add popup category, description, and 3 checklist items from design
      popupDescription: null,
      popupChecklist: [],
    },
  ] satisfies IndustrySectorCard[],
};

export interface BusinessOperationItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "finance"
    | "sales"
    | "procurement"
    | "people"
    | "inventory"
    | "project";
}

export const BUSINESS_OPERATIONS_CONTENT = {
  eyebrow: "Cross-Industry Foundation",
  title: "Business Operations We Transform",
  subtitle:
    "Regardless of sector, our Odoo and ERPNext implementations unify the six core operational pillars every growing business depends on.",
  items: [
    {
      id: "finance-decision-making",
      title: "Finance & Decision Making",
      description:
        "Real-time ledgers, VAT & withholding compliance, cash-flow tracking, and executive financial reports.",
      icon: "finance",
    },
    {
      id: "sales-customer-handling",
      title: "Sales & Customer Handling",
      description:
        "CRM pipelines, quotations, invoicing, follow-ups, and multi-channel customer records in one place.",
      icon: "sales",
    },
    {
      id: "procurement-supplier",
      title: "Procurement & Supplier Management",
      description:
        "Purchase requests, vendor comparisons, approval chains, and automated supplier billing controls.",
      icon: "procurement",
    },
    {
      id: "people-workforce",
      title: "People & Workforce Management",
      description:
        "Ethiopian HRMS payroll, 7%/11% pension rules, leave tracking, and ZKTeco biometric attendance sync.",
      icon: "people",
    },
    {
      id: "inventory-operational",
      title: "Inventory & Operational Control",
      description:
        "Multi-warehouse stock accuracy, barcode scanning, batch/expiry tracking, and low-stock reorder alerts.",
      icon: "inventory",
    },
    {
      id: "project-service-delivery",
      title: "Project & Service Delivery",
      description:
        "Task boards, job costing, resource planning, milestones, and SLA tracking across field and office teams.",
      icon: "project",
    },
  ] satisfies BusinessOperationItem[],
};

export const INDUSTRIES_CTA_CONTENT = {
  title: "Don’t see your industry?",
  description:
    "Every business buys, sells and reports in its own way. Tell us how yours works and we will show you where ERP fits.",
  button: {
    label: "Contact the team",
    href: "#",
  },
  links: [
    { label: "Tell us about your business", href: "#" },
    { label: "See how we implement ERP", href: "/services" },
    { label: "View our work", href: "/our-works" },
  ],
};
