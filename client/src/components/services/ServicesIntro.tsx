import { Lightbulb, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  SERVICES_INTRO_CONTENT,
  type ServiceIntroIcon,
} from "@/data/services";

const INTRO_ICONS: Record<ServiceIntroIcon, typeof ShieldCheck> = {
  compliance: SlidersHorizontal,
  operations: ShieldCheck,
  adoption: Lightbulb,
};

export function ServicesIntro() {
  const { eyebrow, title, items } = SERVICES_INTRO_CONTENT;

  return (
    <section
      aria-labelledby="services-intro-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <Reveal id="services-intro-heading" className="max-w-5xl">
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-14 lg:gap-8">
          {items.map((item, index) => {
            const Icon = INTRO_ICONS[item.icon];
            return (
              <Reveal key={item.id} delay={index * 80} className="h-full">
                <Card className="flex h-full min-h-[260px] flex-col rounded-[15px] border-primary/30 bg-white p-7 sm:min-h-[332px] sm:p-8">
                  <Icon className="h-9 w-9 shrink-0 text-primary" aria-hidden="true" />
                  <div className="mt-10 flex flex-col gap-2 sm:mt-12">
                    <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-primary">
                      {item.eyebrow}
                    </p>
                    <h3 className="text-[22px] font-semibold leading-[1.3] text-black font-open-sans sm:text-[24px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.6] text-text font-roboto sm:text-[16px]">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
