import type { Metadata } from "next";
import { BusinessOperations } from "@/components/industries/BusinessOperations";
import { IndustriesCta } from "@/components/industries/IndustriesCta";
import { IndustriesGrid } from "@/components/industries/IndustriesGrid";
import { IndustriesHero } from "@/components/industries/IndustriesHero";

export const metadata: Metadata = {
  title: "Industries | BelTech Solutions",
  description:
    "ERPNext & Odoo shaped around your industry — from stock-intensive retail to patient records and school administration.",
};

export default function IndustriesPage() {
  return (
    <>
      <IndustriesHero />
      <IndustriesGrid />
      <BusinessOperations />
      <IndustriesCta />
    </>
  );
}
