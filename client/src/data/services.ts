export const SERVICES_META = {
  title: "Services | BelTech Solutions",
  description:
    "ERPNext and Odoo services from BelTech Solutions. We implement, connect and teach the systems your operation runs on.",
};

export type ServicesHeroRowIcon =
  | "erpnext"
  | "hr"
  | "automation"
  | "training";

export interface ServicesHeroRow {
  id: string;
  title: string;
  subtitle: string;
  icon: ServicesHeroRowIcon;
}

export const SERVICES_HERO_CONTENT = {
  title: "ERPNext services that fit how you work.",
  subtitle:
    "ERPNext and Odoo services from BelTech Solutions. We implement, connect and teach the systems your operation runs on.",
  primaryCta: {
    label: "Request a consultation",
    href: "#",
  },
  secondaryCta: {
    label: "Get a demo",
    href: "#",
  },
  rows: [
    {
      id: "erpnext",
      title: "ERPNext",
      subtitle: "Accounting and inventory",
      icon: "erpnext",
    },
    {
      id: "hr-payroll",
      title: "HR and payroll",
      subtitle: "Staff records and salaries",
      icon: "hr",
    },
    {
      id: "automation",
      title: "Automation",
      subtitle: "Approvals and notifications",
      icon: "automation",
    },
    {
      id: "training",
      title: "Training",
      subtitle: "Coaching by role",
      icon: "training",
    },
  ] satisfies ServicesHeroRow[],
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
  phaseLabel: string;
  title: string;
  poweredBy: string;
  description: string;
  specs: ServiceSequenceSpec[];
  cta: {
    label: string;
    href: string;
  };
}

export const SERVICES_SEQUENCE = {
  total: 6,
  items: [
    {
      id: "erpnext",
      position: 1,
      phaseLabel: "PHASE 1",
      title: "ERPNext Implementation",
      poweredBy: "Powered by Frappe & ERPNext",
      description:
        "We configure, migrate, and deploy open-source ERPNext so accounting, inventory, purchasing, and HR operate on one unified data model tailored to Ethiopian regulations.",
      specs: [
        {
          number: "1.1",
          text: "Accounting, Tax & Ethiopian Payroll (7%/11% pension)",
        },
        {
          number: "1.2",
          text: "Inventory, Warehouse & Multi-Branch Stock",
        },
        {
          number: "1.3",
          text: "Sales, CRM & Purchasing Workflows",
        },
        {
          number: "1.4",
          text: "End-to-End Implementation & Go-Live Support",
        },
      ],
      cta: {
        label: "Request quote",
        href: "#",
      },
    },
    {
      id: "odoo",
      position: 2,
      phaseLabel: "PHASE 2",
      title: "Odoo Implementation",
      poweredBy: "Powered by Odoo & Frappe",
      description:
        "Modular Odoo deployments built around how your departments actually collaborate—combining approvals, localized payroll, vertical products, and clean data migration.",
      specs: [
        {
          number: "2.1",
          text: "Approvals, Stock Alerts & Operational Workflows",
        },
        {
          number: "2.2",
          text: "Ethiopian HRMS & Localized Payroll Setup",
        },
        {
          number: "2.3",
          text: "CareCentral, School360 & Yes POS Deployments",
        },
        {
          number: "2.4",
          text: "Data Migration, User Roles & Ongoing Support",
        },
      ],
      cta: {
        label: "Request quote",
        href: "#",
      },
    },
    {
      id: "business-automation",
      position: 3,
      phaseLabel: "PHASE 3",
      title: "Business Automation & Integration",
      poweredBy: "Powered by REST APIs & Webhooks",
      description:
        "Eliminate manual re-entry by wiring your ERP directly to local payment rails, SMS notifications, biometric attendance hardware, and external software APIs.",
      specs: [
        {
          number: "3.1",
          text: "Telebirr & Chapa Payment Gateway Sync",
        },
        {
          number: "3.2",
          text: "SMS Alerts & Automated Customer Notifications",
        },
        {
          number: "3.3",
          text: "ZKTeco Biometric Attendance Integration",
        },
        {
          number: "3.4",
          text: "Custom ERP-to-Third-Party API Pipelines",
        },
      ],
      cta: {
        label: "Request quote",
        href: "#",
      },
    },
    {
      id: "custom-software",
      position: 4,
      phaseLabel: "PHASE 4",
      title: "Custom Software Development",
      poweredBy: "Powered by Bespoke Full-Stack",
      description:
        "When off-the-shelf modules stop short, our engineering team designs and builds bespoke ERP extensions, web portals, and mobile apps engineered for long-term stability.",
      specs: [
        {
          number: "4.1",
          text: "Custom ERP Modules Built for Odoo & ERPNext",
        },
        {
          number: "4.2",
          text: "Bespoke Web Portals & Standalone Applications",
        },
        {
          number: "4.3",
          text: "Mobile Companion Apps for Field Operations",
        },
        {
          number: "4.4",
          text: "Architecture Design, Testing & Long-Term Maintenance",
        },
      ],
      cta: {
        label: "Request quote",
        href: "#",
      },
    },
    {
      id: "bahmni",
      position: 5,
      phaseLabel: "PHASE 5",
      title: "Bahmni EMR Implementation",
      poweredBy: "Powered by Bahmni & OpenMRS",
      description:
        "Structured clinical and hospital digitization connecting patient registration, diagnostics, pharmacy, and ERP-backed billing into one reliable care pathway.",
      specs: [
        {
          number: "5.1",
          text: "Patient Registration, Triage & Clinical Records",
        },
        {
          number: "5.2",
          text: "Lab, Pharmacy & Radiology Workflow Integration",
        },
        {
          number: "5.3",
          text: "Billing Sync with ERP & Inventory Control",
        },
        {
          number: "5.4",
          text: "Hospital Staff Onboarding & Technical Support",
        },
      ],
      cta: {
        label: "Request quote",
        href: "#",
      },
    },
    {
      id: "corporate-training",
      position: 6,
      phaseLabel: "PHASE 6",
      title: "Corporate Training",
      poweredBy: "Powered by Bilingual Instructors",
      description:
        "Practical, role-based enablement in English and Amharic that turns new ERP deployments into confident daily operations across finance, HR, IT, and management.",
      specs: [
        {
          number: "6.1",
          text: "Role-Based Sessions in English & Amharic",
        },
        {
          number: "6.2",
          text: "Hands-On ERPNext & Odoo Operational Labs",
        },
        {
          number: "6.3",
          text: "Admin, Finance & IT Team Enablement Tracks",
        },
        {
          number: "6.4",
          text: "Post-Training Documentation & Adoption Support",
        },
      ],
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
