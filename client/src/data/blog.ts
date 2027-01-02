export const BLOG_FILTERS = [
  "All Articles",
  "ERP Implementation",
  "Odoo & ERPNext",
  "Ethiopian Compliance",
  "Automation & AI",
] as const;

export type BlogFilter = (typeof BLOG_FILTERS)[number];

export const BLOG_HERO_CONTENT = {
  eyebrow: "BELTECH BLOG",
  title: "Practical guides for running your operations.",
  subtitle:
    "ERP software, payroll compliance and digital operations in Ethiopia, written for business owners, finance leads and operations managers.",
  primaryCta: {
    label: "Read the guides",
    href: "#all-posts",
  },
  secondaryCta: {
    label: "Request a quotation",
    href: "#",
  },
  featuredLink: {
    label: "Read Featured Guide",
    href: "#recent-post",
  },
};

export const BLOG_FEATURED_POST = {
  sectionTitle: "Recent Post",
  tag: "Choosing a platform",
  title: "Odoo or ERPNext: which suits your company?",
  description:
    "Odoo suits organisations that want a wide app catalogue and a fast rollout. ERPNext suits manufacturers and distributors that need deep inventory and production at a lower licence cost.",
  ctaLabel: "Read the guides",
  ctaHref: "#",
  image: {
    src: "/images/blog/featured-erpnext-vs-odoo.webp",
    alt: "ERPNext vs Odoo comparison guide",
    width: 1280,
    height: 720,
  },
};

export interface BlogPostItem {
  id: string;
  tag: "Odoo & ERPNext" | "Ethiopian Compliance" | "ERPNext";
  title: string;
  description: string;
  image: string;
  href: string;
}

export const BLOG_POSTS_CONTENT = {
  sectionTitle: "All Post",
  readMoreLabel: "Read More>>",
  emptyMessage: "No articles in this category yet.",
  items: [
    {
      id: "odoo-18-to-20-migration",
      tag: "Odoo & ERPNext",
      title: "Odoo 18 to 20 Migration: A Safe Checklist for Growing Teams",
      description:
        "How to audit custom modules, test accounting balances, and switch versions with minimal downtime.Set these rules up once and test them against a past month.",
      image: "/images/blog/post-thumb.jpg",
      href: "#",
    },
    {
      id: "automating-ethiopian-payroll",
      tag: "Ethiopian Compliance",
      title: "Automating Ethiopian Payroll, Income Tax & 7%/11% Pension",
      description:
        "When attendance records flow straight from the device into payroll, Eliminate manual spreadsheet errors with compliant salary structures, allowances, and ZKTeco attendance sync.",
      image: "/images/blog/post-thumb.jpg",
      href: "#",
    },
    {
      id: "erpnext-manufacturing-landed-costs",
      tag: "ERPNext",
      title: "ERPNext for Manufacturing & Import-Export Landed Costs",
      description:
        "Track bills of materials, customs clearance expenses, and multi-warehouse unit costs accurately.",
      image: "/images/blog/post-thumb.jpg",
      href: "#",
    },
    {
      id: "connecting-erp-telegram-email-n8n",
      tag: "Odoo & ERPNext",
      title: "Connecting ERP to Telegram & Email with n8n Workflows",
      // TODO: Replace duplicated placeholder description from card 1 with n8n workflow description
      description:
        "How to audit custom modules, test accounting balances, and switch versions with minimal downtime.Set these rules up once and test them against a past month.",
      image: "/images/blog/post-thumb.jpg",
      href: "#",
    },
    {
      id: "digitizing-ethiopian-clinics-carecentral",
      tag: "ERPNext",
      title: "Digitizing Ethiopian Clinics with CareCentral EMR",
      description:
        "Move from paper cards to unified OPD/IPD records, lab ordering, and batch-expiry pharmacy tracking.",
      image: "/images/blog/post-thumb.jpg",
      href: "#",
    },
    {
      id: "streamlining-term-fees-school360",
      tag: "ERPNext",
      title: "Streamlining Term Fees & Attendance with School360",
      description:
        "How private schools in Addis Ababa reduce late tuition follow-ups and automate report cards.",
      image: "/images/blog/post-thumb.jpg",
      href: "#",
    },
  ] satisfies BlogPostItem[],
};

export const BLOG_CTA_CONTENT = {
  title: "Have a question we haven’t covered?",
  description:
    "Join business leaders and finance teams across Addis Ababa receiving practical Odoo, ERPNext, and Ethiopian payroll insights straight to their inbox.",
  ctaLabel: "Contact Our Team",
  ctaHref: "#",
};
