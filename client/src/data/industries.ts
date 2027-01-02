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
