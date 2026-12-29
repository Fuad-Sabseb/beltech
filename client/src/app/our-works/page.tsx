import type { Metadata } from "next";
import { OurWorksFeatures } from "@/components/our-works/OurWorksFeatures";
import { OurWorksHero } from "@/components/our-works/OurWorksHero";
import { OurWorksIntro } from "@/components/our-works/OurWorksIntro";

export const metadata: Metadata = {
  title: "Our Works | BelTech Solutions",
  description:
    "A look at systems BelTech Solutions has delivered for businesses and institutions in Addis Ababa.",
};

export default function OurWorksPage() {
  return (
    <>
      <OurWorksHero />
      <OurWorksIntro />
      <OurWorksFeatures />
    </>
  );
}
