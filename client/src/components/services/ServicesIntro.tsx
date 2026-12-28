import { Lightbulb, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/ui/Card";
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
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal id="services-intro-heading" className="max-w-6xl">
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
                    <p className="text-[18px] font-medium uppercase tracking-[0.6px] text-primary sm:text-[20px]">
                      {item.eyebrow}
                    </p>
                    <h3 className="text-[22px] font-semibold leading-snug text-black sm:text-[24px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-text sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
