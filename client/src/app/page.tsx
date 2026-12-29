import { AutomationIntegration } from "@/components/home/AutomationIntegration";
import { BeltechImpact } from "@/components/home/BeltechImpact";
import { ClientLogos } from "@/components/home/ClientLogos";
import { CorporateTraining } from "@/components/home/CorporateTraining";
import { DemoCta } from "@/components/home/DemoCta";
import { EnterprisePlatforms } from "@/components/home/EnterprisePlatforms";
import { Faq } from "@/components/home/Faq";
import { FlagshipProducts } from "@/components/home/FlagshipProducts";
import { Hero } from "@/components/home/Hero";
import { Industries } from "@/components/home/Industries";
import { Solutions } from "@/components/home/Solutions";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyPlatform } from "@/components/home/WhyPlatform";

const showTestimonials = process.env.NEXT_PUBLIC_SHOW_TESTIMONIALS === "true";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Solutions />
      <WhyPlatform />
      <EnterprisePlatforms />
      <CorporateTraining />
      <FlagshipProducts />
      <Industries />
      <BeltechImpact />
      <AutomationIntegration />
      {showTestimonials ? <Testimonials /> : null}
      <Faq />
      <DemoCta />
    </>
  );
}
