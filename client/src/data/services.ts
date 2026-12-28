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
  captionTitle?: string;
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
    {
      id: "custom-software",
      position: 3,
      serviceLabel: "SERVICE 3",
      title: "Custom Software Development",
      captionTitle: "Custom Software",
      description:
        "When off-the-shelf modules stop short, our engineering team designs and builds bespoke ERP extensions, web portals, and mobile apps engineered for long-term stability.",
      specs: [
        {
          number: "3.1",
          text: "Custom ERP Modules Built for Odoo & ERPNext",
        },
        {
          number: "3.2",
          text: "Bespoke Web Portals & Standalone Applications",
        },
        {
          number: "3.3",
          text: "Mobile Companion Apps for Field Operations",
        },
        {
          number: "3.4",
          text: "Architecture Design, Testing & Long-Term Maintenance",
        },
      ],
      image: {
        src: "/images/services/custom-software-development.webp",
        width: 1042,
        height: 1040,
        alt: "Custom software illustration showing a web interface, mobile app, code layer, and database connected from bottom to top.",
      },
      cta: {
        label: "Request Demo",
        href: "#",
      },
    },
    {
      id: "bahmni",
      position: 4,
      serviceLabel: "SERVICE 4",
      title: "Bahmni EMR Implementation",
      captionTitle: "Bahmni EMR",
      description:
        "Structured clinical and hospital digitization connecting patient registration, diagnostics, pharmacy, and ERP-backed billing into one reliable care pathway.",
      specs: [
        {
          number: "4.1",
          text: "Patient Registration, Triage & Clinical Records",
        },
        {
          number: "4.2",
          text: "Lab, Pharmacy & Radiology Workflow Integration",
        },
        {
          number: "4.3",
          text: "Billing Sync with ERP & Inventory Control",
        },
        {
          number: "4.4",
          text: "Hospital Staff Onboarding & Technical Support",
        },
      ],
      image: {
        src: "/images/services/bahmni-emr-implementation.webp",
        width: 1042,
        height: 1002,
        alt: "Hospital EMR illustration showing a patient record, vitals monitor, lab sample, and prescription connected.",
      },
      cta: {
        label: "Request Demo",
        href: "#",
      },
    },
    {
      id: "corporate-training",
      position: 5,
      serviceLabel: "SERVICE 5",
      title: "Corporate Training",
      description:
        "Practical, role-based enablement in English and Amharic that turns new ERP deployments into confident daily operations across finance, HR, IT, and management.",
      specs: [
        {
          number: "5.1",
          text: "Role-Based Sessions in English & Amharic",
        },
        {
          number: "5.2",
          text: "Hands-On ERPNext & Odoo Operational Labs",
        },
        {
          number: "5.3",
          text: "Admin, Finance & IT Team Enablement Tracks",
        },
        {
          number: "5.4",
          text: "Post-Training Documentation & Adoption Support",
        },
      ],
      image: {
        src: "/images/services/corporate-training.webp",
        width: 1040,
        height: 990,
        alt: "Corporate training illustration showing an analytics dashboard above team modules and certification badges.",
      },
      cta: {
        label: "Request Demo",
        href: "#",
      },
    },
    {
      id: "business-automation",
      position: 6,
      serviceLabel: "SERVICE 6",
      title: "Business Automation & Integration",
      captionTitle: "Business Automation",
      description:
        "Eliminate manual re-entry by wiring your ERP directly to local payment rails, SMS notifications, biometric attendance hardware, and external software APIs.",
      specs: [
        {
          number: "6.1",
          text: "Telebirr & Chapa Payment Gateway Sync",
        },
        {
          number: "6.2",
          text: "SMS Alerts & Automated Customer Notifications",
        },
        {
          number: "6.3",
          text: "ZKTeco Biometric Attendance Integration",
        },
        {
          number: "6.4",
          text: "Custom ERP-to-Third-Party API Pipelines",
        },
      ],
      image: {
        src: "/images/services/business-automation-integration.webp",
        width: 1040,
        height: 984,
        alt: "Business automation diagram connecting an ERP and external systems around a central integration hub.",
      },
      cta: {
        label: "Request quote",
        href: "#",
      },
    },
  ] satisfies ServiceSequenceItem[],
};

export interface ServicesFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SERVICES_FAQ_CONTENT = {
  title: "Frequently asked questions",
  items: [
    {
      id: "erp-systems",
      question: "What ERP systems does BelTech implement?",
      answer:
        "BelTech implements and customizes Odoo and ERPNext for finance, sales, inventory, HR, manufacturing, and related operations.",
    },
    {
      id: "training",
      question: "Do you train the company team after go-live?",
      answer:
        "Yes. Corporate ERP training is part of how BelTech works. Sessions are organised by role for the people who will use the system every day, not only for IT.",
    },
    {
      id: "location",
      question: "Where is BelTech based, and who do you work with?",
      answer:
        "BelTech Solutions is based in Addis Ababa, Ethiopia, and supports businesses across Africa that need ERP, automation, training, or custom software.",
    },
    {
      id: "products",
      question: "What products does BelTech offer besides implementation?",
      answer:
        "Products include Ethiopian HRMS for payroll and attendance, CareCentral for hospitals and clinics, and School360 for school management, all built around Odoo where relevant.",
    },
  ] satisfies ServicesFaqItem[],
};

export interface ServicesContactAction {
  label: string;
  href: string;
}

export const SERVICES_CONTACT_CONTENT = {
  heading: "Let’s discuss your project.",
  description:
    "Based in Addis Ababa, serving businesses in Ethiopia and across Africa.",
  actions: [
    {
      label: "Request a consultation",
      href: "#",
    },
    {
      label: "View Our Portfolio",
      href: "#",
    },
  ] satisfies ServicesContactAction[],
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
