export interface OurWorksHeroTile {
  id: string;
  title: string;
  items: string[];
  highlighted?: boolean;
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
}

export const OUR_WORKS_FEATURES_CONTENT: OurWorksFeatureItem[] = [
  {
    id: "tax-pension",
    title: "Ethiopian Tax & Pension Engine",
    description:
      "Automated income tax brackets, VAT, withholding tax, and 7% / 11% pension calculations built directly into payroll and accounting ledgers.",
    category: "Payroll & Finance",
    icon: "dollar",
  },
  {
    id: "multi-warehouse",
    title: "Multi-Warehouse Inventory",
    description:
      "Real-time stock tracking across branches, batch and expiry management, barcode scanning, and automated reorder rules.",
    category: "Supply Chain",
    icon: "box",
  },
  {
    id: "approval-workflows",
    title: "Multi-Tier Approval Workflows",
    description:
      "Configurable sign-off chains for purchase orders, leave requests, expenses, and journal entries with full audit trails.",
    category: "Governance",
    icon: "check-square",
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
  },
];
