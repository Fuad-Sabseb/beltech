export const HERO_CONTENT = {
  title: "ERP that adapts to your business, not the other way around.",
  subtitle:
    "Odoo and ERPNext setup, training, and custom software, delivered by a local team.",
  primaryCta: {
    label: "Get Free Consultation",
    href: "#",
  },
  secondaryCta: {
    label: "Book A Call",
    href: "#",
  },
};

export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  /** Optional crop class to match Figma framing for uncropped source PNGs */
  imgClassName?: string;
}

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: "yassin-mohammed",
    name: "Yassin Mohammed Import and Export",
    src: "/images/clients/client-1.png",
    width: 209,
    height: 74,
    imgClassName: "scale-[1.35] object-center",
  },
  {
    id: "client-2",
    name: "Client partner",
    src: "/images/clients/client-2.png",
    width: 182,
    height: 65,
    imgClassName: "scale-[1.15] object-center",
  },
  {
    id: "wildan-transit",
    name: "Wildan Transit",
    src: "/images/clients/client-3.png",
    width: 77,
    height: 77,
  },
  {
    id: "g4-delivery",
    name: "G4 Delivery",
    src: "/images/clients/client-4.png",
    width: 109,
    height: 75,
    imgClassName: "scale-[1.25] object-center",
  },
  {
    id: "mm",
    name: "M&M",
    src: "/images/clients/client-5.png",
    width: 114,
    height: 55,
  },
  {
    id: "firma",
    name: "FIRMA",
    src: "/images/clients/client-6.png",
    width: 136,
    height: 49,
  },
  {
    id: "waliya-games",
    name: "Waliya Games",
    src: "/images/clients/client-7.png",
    width: 62,
    height: 57,
  },
  {
    id: "client-8",
    name: "Client partner",
    src: "/images/clients/client-8.png",
    width: 142,
    height: 34,
    imgClassName: "scale-[1.15] object-center",
  },
  {
    id: "client-9",
    name: "Client partner",
    src: "/images/clients/client-9.png",
    width: 67,
    height: 67,
  },
  {
    id: "client-10",
    name: "Client partner",
    src: "/images/clients/client-10.png",
    width: 64,
    height: 64,
  },
  {
    id: "client-11",
    name: "Client partner",
    src: "/images/clients/client-11.png",
    width: 84,
    height: 43,
    imgClassName: "scale-[1.2] object-center",
  },
];
