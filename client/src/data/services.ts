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
