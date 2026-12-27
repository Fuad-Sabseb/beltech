import { ClientLogos } from "@/components/home/ClientLogos";
import { CorporateTraining } from "@/components/home/CorporateTraining";
import { EnterprisePlatforms } from "@/components/home/EnterprisePlatforms";
import { FlagshipProducts } from "@/components/home/FlagshipProducts";
import { Hero } from "@/components/home/Hero";
import { Industries } from "@/components/home/Industries";
import { Solutions } from "@/components/home/Solutions";
import { WhyPlatform } from "@/components/home/WhyPlatform";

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
    </>
  );
}
