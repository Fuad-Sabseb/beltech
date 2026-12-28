import type { Metadata } from "next";
import { PlatformLogos } from "@/components/services/PlatformLogos";
import { ContactBanner } from "@/components/services/ContactBanner";
import { DeliveryValue } from "@/components/services/DeliveryValue";
import { ServiceSequence } from "@/components/services/ServiceSequence";
import { ServicesFaq } from "@/components/services/ServicesFaq";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesIntro } from "@/components/services/ServicesIntro";
import { SERVICES_META } from "@/data/services";

export const metadata: Metadata = {
  title: SERVICES_META.title,
  description: SERVICES_META.description,
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesIntro />
      <PlatformLogos />
      <DeliveryValue />
      <ServiceSequence />
      <ServicesFaq />
      <ContactBanner />
    </>
  );
}
