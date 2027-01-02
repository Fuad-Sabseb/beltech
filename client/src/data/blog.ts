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
