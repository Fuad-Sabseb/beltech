import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  SERVICES_INTRO_CONTENT,
  type ServiceIntroIcon,
} from "@/data/services";

function IntroIcon({ icon }: { icon: ServiceIntroIcon }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-7 w-7 shrink-0 text-primary",
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "compliance":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 8h18M3 16h18" />
          <circle cx="8" cy="8" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="15" cy="16" r="2.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "operations":
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.8 8 11.3 4.6-1.5 8-6.2 8-11.3V5.5L12 2zm-1.1 13.2l-3.2-3.2 1.4-1.4 1.8 1.8 4.4-4.4 1.4 1.4-5.8 5.8z" />
        </svg>
      );
    case "adoption":
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 2a7 7 0 0 0-7 7c0 2.4 1.2 4.5 3 5.8V18a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-3.2c1.8-1.3 3-3.4 3-5.8a7 7 0 0 0-7-7zm.4 11.5L11 10.2H8.8l3.6-5.2-1.1 3.3h2.2l-1.1 5.2z" />
        </svg>
      );
  }
}

export function ServicesIntro() {
  const { eyebrow, title, items } = SERVICES_INTRO_CONTENT;

  return (
    <section
      aria-labelledby="services-intro-heading"
      className="w-full bg-white py-14 sm:py-16 lg:py-[clamp(48px,5.5vw,84px)]"
    >
      <Container>
        <Reveal id="services-intro-heading" className="max-w-5xl">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            className="lg:gap-[clamp(6px,1.2dvh,15px)]"
            titleClassName="lg:text-[clamp(26px,4dvh,42px)]"
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-3 lg:mt-[clamp(28px,3.2vw,44px)] lg:gap-7">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 80} className="h-full">
              <Card className="flex h-full flex-col rounded-[14px] border-[#CBD5E1]/90 bg-white p-6 sm:p-7">
                <IntroIcon icon={item.icon} />
                <div className="mt-5 flex flex-col gap-1.5">
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-primary">
                    {item.eyebrow}
                  </p>
                  <h3 className="font-open-sans text-[20px] font-semibold leading-[1.3] text-black sm:text-[21px]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-roboto text-[14px] leading-[1.6] text-text sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
