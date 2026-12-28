export const SERVICES_META = {
  title: "Services | BelTech Solutions",
  description:
    "ERPNext and Odoo services from BelTech Solutions. We implement, connect and teach the systems your operation runs on.",
};

export type ServicesHeroTileIcon =
  | "chart"
  | "grid"
  | "zap"
  | "graduation";

export interface ServicesHeroTile {
  id: string;
  label: string;
  icon: ServicesHeroTileIcon;
  highlighted: boolean;
}

export const SERVICES_HERO_CONTENT = {
  titleLead: "ERP services that fit",
  titleAccent: "how you work.",
  subtitle:
    "ERPNext and Odoo services from BelTech Solutions. We implement, connect and teach the systems your operation runs on.",
  primaryCta: {
    label: "Request a consultation",
    href: "#",
  },
  secondaryCta: {
    label: "Book a call",
    href: "#",
  },
  tiles: [
    { id: "erpnext", label: "ERPNext", icon: "chart", highlighted: false },
    { id: "odoo", label: "Odoo", icon: "grid", highlighted: true },
    { id: "automation", label: "Automation", icon: "zap", highlighted: false },
    { id: "training", label: "Training", icon: "graduation", highlighted: false },
  ] satisfies ServicesHeroTile[],
};

export type ServiceIntroIcon = "compliance" | "operations" | "adoption";

export interface ServiceIntroItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: ServiceIntroIcon;
}

export const SERVICES_INTRO_CONTENT = {
  eyebrow: "BELTECH SOLUTIONS",
  title:
    "BelTech helps businesses put ERP, corporate training, automation, and custom software into daily operations.",
  items: [
    {
      id: "compliance",
      eyebrow: "COMPLIANCE",
      title: "Set up for local rules",
      description:
        "Local regulations, tax requirements and multi-language features.",
      icon: "compliance",
    },
    {
      id: "operations",
      eyebrow: "OPERATIONS",
      title: "Connected departments",
      description:
        "Manufacturing, inventory, sales, HR and accounting in one system.",
      icon: "operations",
    },
    {
      id: "adoption",
      eyebrow: "ADOPTION",
      title: "Support after go-live",
      description:
        "Role-based training, ongoing maintenance and system upgrades.",
      icon: "adoption",
    },
  ] satisfies ServiceIntroItem[],
};

export type ServiceValueIcon =
  | "chart"
  | "grid"
  | "code"
  | "graduation"
  | "zap";

export interface ServiceValueItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceValueIcon;
  layout: "wide" | "compact";
  tags?: string[];
}

export const SERVICES_VALUE_CONTENT = {
  eyebrow: "HOW BELTECH DELIVERS VALUE",
  title: "From process clarity to supported systems.",
  items: [
    {
      id: "erpnext",
      title: "ERPNext Implementation",
      description:
        "Unified accounting, inventory, HR, payroll, and manufacturing deployed on open-source ERPNext.",
      icon: "chart",
      layout: "wide",
      tags: ["Accounting", "Inventory", "HR & payroll", "Manufacturing"],
    },
    {
      id: "odoo",
      title: "Odoo Implementation",
      description:
        "Modular CRM, approvals, stock alerts, and multi-company workflows tailored around your teams.",
      icon: "grid",
      layout: "wide",
      tags: ["CRM", "Approvals", "Stock alerts", "Multi-company"],
    },
    {
      id: "custom-software",
      title: "Custom Software",
      description: "Bespoke ERP modules, web portals, and mobile apps.",
      icon: "code",
      layout: "compact",
    },
    {
      id: "corporate-training",
      title: "Corporate Training",
      description: "Role-based ERP and workflow coaching for staff.",
      icon: "graduation",
      layout: "compact",
    },
    {
      id: "automation",
      title: "Automation & APIs",
      description: "Connect Telebirr, SMS, biometrics, and REST APIs.",
      icon: "zap",
      layout: "compact",
    },
  ] satisfies ServiceValueItem[],
};

export const SERVICES_ENGINES_INTRO = {
  eyebrow: "BelTech Solutions",
  title: "Six specialized engines for African enterprise.",
  description:
    "Scroll through our complete delivery specification—from localized ERPNext and Odoo deployments to custom engineering, hospital EMR systems, and bilingual corporate training.",
};

export interface ServiceSequenceSpec {
  number: string;
  text: string;
}

export interface ServiceSequenceItem {
  id: string;
  position: number;
  serviceLabel: string;
  title: string;
  description: string;
  specs: ServiceSequenceSpec[];
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  cta: {
    label: string;
    href: string;
  };
}

export const SERVICES_SEQUENCE = {
  total: 6,
  items: [
    {
      id: "odoo",
      position: 1,
      serviceLabel: "SERVICE 1",
      title: "Odoo Implementation",
      description:
        "Modular Odoo deployments built around how your departments actually collaborate—combining approvals, localized payroll, vertical products, and clean data migration.",
      specs: [
        {
          number: "1.1",
          text: "Approvals, Stock Alerts & Operational Workflows",
        },
        {
          number: "1.2",
          text: "Ethiopian HRMS & Localized Payroll Setup",
        },
        {
          number: "1.3",
          text: "CareCentral, School360 & Yes POS Deployments",
        },
        {
          number: "1.4",
          text: "Data Migration, User Roles & Ongoing Support",
        },
      ],
      image: {
        src: "/images/services/odoo-implementation.webp",
        width: 1040,
        height: 964,
        alt: "Odoo modules for sales, purchase orders, HRMS, and approvals connected to one another.",
      },
      cta: {
        label: "Request Demo",
        href: "#",
      },
    },
    {
      id: "erpnext",
      position: 2,
      serviceLabel: "SERVICE 2",
      title: "ERPNext Implementation",
      description:
        "We configure, migrate, and deploy open-source ERPNext so accounting, inventory, purchasing, and HR operate on one unified data model tailored to Ethiopian regulations.",
      specs: [
        {
          number: "2.1",
          text: "Accounting, Tax & Ethiopian Payroll (7%/11% pension)",
        },
        {
          number: "2.2",
          text: "Inventory, Warehouse & Multi-Branch Stock",
        },
        {
          number: "2.3",
          text: "Sales, CRM & Purchasing Workflows",
        },
        {
          number: "2.4",
          text: "End-to-End Implementation & Go-Live Support",
        },
      ],
      image: {
        src: "/images/services/erpnext-implementation.webp",
        width: 1072,
        height: 940,
        alt: "ERPNext connecting accounts, stock, CRM, and HR and payroll around one central system.",
      },
      cta: {
        label: "Request Demo",
        href: "#",
      },
    },
  ] satisfies ServiceSequenceItem[],
};

export interface PlatformLogo {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  className: string;
}

export const SERVICES_PLATFORMS_CONTENT = {
  heading: "PLATFORMS WE WORK WITH",
  logos: [
    {
      id: "odoo",
      name: "Odoo",
      src: "/images/odoo-logo.png",
      width: 480,
      height: 259,
      className: "h-[100px] w-auto object-contain sm:h-[115px]",
    },
    {
      id: "erpnext",
      name: "ERPNext",
      src: "/images/erpnext-logo.png",
      width: 400,
      height: 245,
      className: "h-[96px] w-auto object-contain sm:h-[110px]",
    },
    {
      id: "bahmni",
      name: "Bahmni",
      src: "/images/bahmni-logo.png",
      width: 2500,
      height: 700,
      className: "h-[52px] w-auto object-contain sm:h-[58px]",
    },
  ] satisfies PlatformLogo[],
};
