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
