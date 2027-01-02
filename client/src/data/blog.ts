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
