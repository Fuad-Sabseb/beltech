import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  WorkBarsIcon,
  WorkClockIcon,
  WorkMonitorIcon,
  WorkPeopleIcon,
  WorkPulseIcon,
  WorkShieldIcon,
} from "@/components/about/icons";
import {
  ABOUT_HOW_WE_WORK_CONTENT,
  type AboutHowWeWorkIcon,
} from "@/data/about";

const WORK_ICONS: Record<
  AboutHowWeWorkIcon,
  { Icon: typeof WorkClockIcon; className: string }
> = {
  clock: { Icon: WorkClockIcon, className: "h-[20px] w-[20px]" },
  people: { Icon: WorkPeopleIcon, className: "h-auto w-[21px]" },
  monitor: { Icon: WorkMonitorIcon, className: "h-auto w-[20px]" },
  pulse: { Icon: WorkPulseIcon, className: "h-auto w-[20px]" },
  shield: { Icon: WorkShieldIcon, className: "h-auto w-[18px]" },
  bars: { Icon: WorkBarsIcon, className: "h-auto w-[16px]" },
};

export function AboutHowWeWork() {
  const { eyebrow, title, description, cards } = ABOUT_HOW_WE_WORK_CONTENT;

  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="w-full bg-white pb-16 pt-4 sm:pb-20 sm:pt-6 lg:pb-[clamp(32px,5.5dvh,80px)] lg:pt-[clamp(12px,2.4dvh,32px)]"
    >
      <Container>
        <Reveal id="how-we-work-heading" className="max-w-[860px]">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            subtitle={description}
            className="lg:gap-[clamp(8px,1.6dvh,16px)]"
            titleClassName="max-w-[600px] lg:text-[clamp(26px,4dvh,40px)]"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-[clamp(28px,5dvh,56px)] lg:grid-cols-3 lg:grid-rows-[repeat(3,clamp(170px,24.6dvh,190px))] lg:gap-x-5 lg:gap-y-[clamp(20px,4.4dvh,34px)]">
          {cards.map((card, index) => {
            const { Icon, className } = WORK_ICONS[card.icon];
            const hasPhoto = card.photo.src.length > 0;

            return (
              <Reveal
                key={card.id}
                delay={index * 60}
                className={`h-full ${card.placement}`}
              >
                <Card
                  className={`flex h-full flex-col rounded-[14px] border-[#0088FF]/40 bg-white p-5 sm:p-6 lg:px-[21px] lg:py-[20px] ${
                    hasPhoto ? "lg:min-h-0" : ""
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center text-primary">
                      <Icon className={className} />
                    </span>
                    <h3 className="font-poppins text-[17px] font-semibold leading-[1.35] text-navy sm:text-[18px] lg:text-[clamp(16px,2.1dvh,18px)]">
                      {card.title}
                    </h3>
                  </div>

                  <p className="mt-2 pl-9 text-[13px] leading-[1.6] text-muted sm:text-[14px] lg:text-[clamp(12.5px,1.75dvh,14px)]">
                    {card.description}
                  </p>

                  <p className="mt-auto pt-3 pl-9 text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-primary">
                    {card.tag}
                  </p>

                  {hasPhoto ? (
                    <div
                      className={`relative mt-3 w-full shrink-0 overflow-hidden rounded-[8px] ${card.photo.aspect}`}
                    >
                      <Image
                        src={card.photo.src}
                        alt={card.photo.alt}
                        fill
                        sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, 90vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
