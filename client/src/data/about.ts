export const ABOUT_META = {
  title: "About | BelTech Solutions",
  description:
    "Based in Lamberet, Addis Ababa, BelTech Solutions partners with growing Ethiopian and African organizations to turn complex operations into reliable, everyday digital workflows.",
};

export const ABOUT_HERO_CONTENT = {
  eyebrow: "ABOUT BELTECH SOLUTIONS",
  titleLead: "Empowering African businesses with",
  titleAccent: "practical technology.",
  subtitle:
    "Based in Lamberet, Addis Ababa, BelTech Solutions partners with growing Ethiopian and African organizations to turn complex operations into reliable, everyday digital workflows.",
  primaryCta: {
    label: "Request a consultation",
    href: "#",
  },
  secondaryCta: {
    label: "Get a Demo",
    href: "#",
  },
};

export const ABOUT_SOLUTIONS_CONTENT = {
  eyebrow: "SOLUTIONS ARCHIVE",
  title: "Built to simplify daily operations.",
  description:
    "Founded in Addis Ababa to replace rigid software and spreadsheets with localized, open-source ERP backed by hands-on local support.",
  card: {
    eyebrow: "FROM ADDIS ABABA",
    title: "Practical software for growing teams.",
    description:
      "Unifying HRMS, CareCentral, School360, Yes POS, ERPNext, and Odoo under one dependable partner.",
  },
};

export const ABOUT_WHO_WE_ARE_CONTENT = {
  eyebrow: "WHO WE ARE",
  title: "Built for local compliance & real-world growth.",
  description:
    "We combine deep understanding of Ethiopian business regulations with modern open-source platforms like Odoo and ERPNext. Our mission and vision guide every ERP implementation, workflow customization, and corporate training program we deliver across Ethiopia and Africa.",
  cards: [
    {
      id: "mission",
      eyebrow: "OUR MISSION",
      title: "Make enterprise systems accessible and dependable.",
      description:
        "To empower organizations across Ethiopia and Africa with tailored ERP implementations, hands-on corporate training, workflow automation, and custom software that teams actually enjoy using every day.",
    },
    {
      id: "vision",
      eyebrow: "OUR VISION",
      title: "Become the trusted digital backbone for African enterprises.",
      description:
        "To lead practical digital transformation by delivering localized, scalable software platforms—from HRMS and healthcare EMR to retail POS and multi-branch ERP—backed by responsive local engineering support.",
    },
  ],
};

export type AboutCoreValueIcon =
  | "clock"
  | "people"
  | "monitor"
  | "pulse"
  | "shield"
  | "bars";

export interface AboutCoreValueItem {
  id: string;
  icon: AboutCoreValueIcon;
  title: string;
  description: string;
  tag: string;
}

export const ABOUT_CORE_VALUES_CONTENT = {
  eyebrow: "CORE VALUES",
  title: "What guides our work",
  description:
    "These six standards reflect how our engineers and trainers show up on every project—from initial scoping and compliance setup to long-term support.",
  items: [
    {
      id: "local-relevance",
      icon: "clock",
      title: "Local Relevance",
      description:
        "Built for Ethiopian tax, 7%/11% pension rules, and everyday business realities.",
      tag: "COMPLIANCE",
    },
    {
      id: "people-first",
      icon: "people",
      title: "People First",
      description:
        "Clear, role-based training in Amharic and English so teams adopt with confidence.",
      tag: "ENABLEMENT",
    },
    {
      id: "open-flexible",
      icon: "monitor",
      title: "Open & Flexible",
      description:
        "Powered by Odoo and ERPNext so you own your data without heavy lock-in.",
      tag: "ARCHITECTURE",
    },
    {
      id: "reliability",
      icon: "pulse",
      title: "Built for Reliability",
      description:
        "Dependable, offline-resilient workflows designed for real-world connectivity.",
      tag: "RELIABILITY",
    },
    {
      id: "honest-partnership",
      icon: "shield",
      title: "Honest Partnership",
      description:
        "Transparent scoping, clear milestones, and responsive local support after launch.",
      tag: "TRUST",
    },
    {
      id: "practical-results",
      icon: "bars",
      title: "Practical Results",
      description:
        "Faster closings, accurate stock, less manual entry, and clear visibility.",
      tag: "IMPACT",
    },
  ] satisfies AboutCoreValueItem[],
};

export type AboutHowWeWorkIcon =
  | "clock"
  | "people"
  | "monitor"
  | "pulse"
  | "shield"
  | "bars";

export interface AboutHowWeWorkCard {
  id: string;
  icon: AboutHowWeWorkIcon;
  title: string;
  description: string;
  tag: string;
  placement: string;
  photo: {
    src: string;
    alt: string;
    aspect: string;
  };
}

export const ABOUT_HOW_WE_WORK_CONTENT = {
  eyebrow: "HOW WE WORK",
  title: "Our principles & approach",
  description:
    "These working principles shape our daily delivery, keeping every rollout transparent, locally compliant, and built for lasting client partnerships.",
  cards: [
    {
      id: "local-compliance",
      icon: "clock",
      title: "Local Compliance First",
      description:
        "Every HR, payroll, and accounting rollout accounts for Ethiopian tax brackets, VAT, withholding, and 7%/11% pension rules from day one.",
      tag: "COMPLIANCE",
      placement: "lg:col-start-1 lg:row-start-1",
      photo: {
        src: "",
        alt: "",
        aspect: "",
      },
    },
    {
      id: "open-source-flexibility",
      icon: "monitor",
      title: "Open-Source Flexibility",
      description:
        "By building on Odoo, ERPNext, and modern web stacks, our clients avoid heavy per-seat vendor lock-in and own their operational data.",
      tag: "ARCHITECTURE",
      placement: "lg:col-start-2 lg:row-start-1 lg:row-span-2",
      photo: {
        src: "/images/tech.png",
        alt: "Laptop and mobile devices connected to cloud software modules, illustrating open-source system flexibility",
        aspect: "aspect-[323/202]",
      },
    },
    {
      id: "long-term-support",
      icon: "shield",
      title: "Long-Term Local Support",
      description:
        "Our engineers operate right out of Addis Ababa, offering ongoing maintenance, upgrades, and direct technical support whenever you need it.",
      tag: "PARTNERSHIP",
      placement: "lg:col-start-3 lg:row-start-1",
      photo: {
        src: "",
        alt: "",
        aspect: "",
      },
    },
    {
      id: "corporate-training",
      icon: "people",
      title: "Corporate Training & Adoption",
      description:
        "Software only delivers value when teams use it confidently. We provide structured, role-based onboarding in both Amharic and English.",
      tag: "ENABLEMENT",
      placement: "lg:col-start-1 lg:row-start-2 lg:row-span-2",
      photo: {
        src: "/images/meeting.png",
        alt: "Colleagues reviewing an ERP dashboard together during a BelTech corporate training session",
        aspect: "aspect-[323/202]",
      },
    },
    {
      id: "offline-resilient",
      icon: "pulse",
      title: "Offline-Resilient Design",
      description:
        "From retail checkouts to multi-branch operations, our solutions are designed to stay dependable even during connectivity fluctuations.",
      tag: "RELIABILITY",
      placement: "lg:col-start-2 lg:row-start-3",
      photo: {
        src: "",
        alt: "",
        aspect: "",
      },
    },
    {
      id: "measurable-impact",
      icon: "bars",
      title: "Measurable Impact",
      description:
        "We focus on clear operational outcomes—faster monthly closings, accurate stock counts, reduced manual entry, and real-time visibility.",
      tag: "RESULTS",
      placement: "lg:col-start-3 lg:row-start-2 lg:row-span-2",
      photo: {
        src: "/images/chart.png",
        alt: "Hand supporting a rising bar chart with an upward arrow, representing measurable business results",
        aspect: "aspect-[314/211]",
      },
    },
  ] satisfies AboutHowWeWorkCard[],
};

export const ABOUT_CTA_CONTENT = {
  title: "Work with BelTech Solutions",
  description:
    "Whether you are replacing spreadsheets, connecting systems or training a team, we start with how you work. Talk to us in Addis Ababa about ERP implementation, custom software or corporate training.",
  primaryCta: {
    label: "Request a consultation",
    href: "#",
  },
  secondaryCta: {
    label: "Read our ERP guides",
    href: "#",
  },
  productsLabel: "Or view our products",
  products: [
    { id: "ethiopian-hrms", label: "Ethiopian HRMS", href: "#" },
    { id: "carecentral", label: "CareCentral", href: "#" },
    { id: "school360", label: "School360", href: "#" },
    { id: "yes-pos", label: "Yes POS", href: "#" },
  ],
};
