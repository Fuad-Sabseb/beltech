export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Service", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Our Works", href: "/our-works" },
  { label: "Industries", href: "/industries" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#" },
  { label: "Learn", href: "#" },
];

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
  width: number;
  height: number;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Facebook",
    href: "#",
    icon: "/icons/social-facebook.svg",
    width: 14,
    height: 14,
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: "/icons/social-linkedin.svg",
    width: 12,
    height: 12,
  },
  {
    label: "Telegram",
    href: "#",
    icon: "/icons/social-telegram.svg",
    width: 13,
    height: 12,
  },
  {
    label: "Email",
    href: "mailto:beltechsolns@gmail.com",
    icon: "/icons/social-mail.svg",
    width: 12,
    height: 12,
  },
  {
    label: "Instagram",
    href: "#",
    icon: "/icons/social-instagram.svg",
    width: 12,
    height: 12,
  },
  {
    label: "YouTube",
    href: "#",
    icon: "/icons/social-youtube.svg",
    width: 12,
    height: 12,
  },
  {
    label: "WhatsApp",
    href: "#",
    icon: "/icons/social-whatsapp.svg",
    width: 12,
    height: 12,
  },
];

export const SITE_CONTACT = {
  address: "2nd floor, Cool building, Lamberet, Addis Ababa, Ethiopia",
  phones: ["+251 955 935 455", "+251 932 058 398"],
  email: "beltechsolns@gmail.com",
};
