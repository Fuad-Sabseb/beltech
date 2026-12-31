import type { Metadata } from "next";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutHero } from "@/components/about/AboutHero";
import { CoreValues } from "@/components/about/CoreValues";
import { AboutHowWeWork } from "@/components/about/HowWeWork";
import { SolutionsArchive } from "@/components/about/SolutionsArchive";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { ABOUT_META } from "@/data/about";

export const metadata: Metadata = {
  title: ABOUT_META.title,
  description: ABOUT_META.description,
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <SolutionsArchive />
      <WhoWeAre />
      <CoreValues />
      <AboutHowWeWork />
      <AboutCta />
    </>
  );
}
