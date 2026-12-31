import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ABOUT_CORE_VALUES_CONTENT,
  type AboutCoreValueIcon,
} from "@/data/about";
import {
  BarChartIcon,
  ClockIcon,
  MonitorIcon,
  PeopleIcon,
  PulseIcon,
  ShieldIcon,
} from "@/components/about/icons";

const VALUE_ICONS: Record<
  AboutCoreValueIcon,
  { Icon: typeof ClockIcon; className: string }
> = {
  clock: { Icon: ClockIcon, className: "h-[42px] w-[42px]" },
  people: { Icon: PeopleIcon, className: "h-auto w-[42px]" },
  monitor: { Icon: MonitorIcon, className: "h-auto w-[42px]" },
  pulse: { Icon: PulseIcon, className: "h-auto w-[20px]" },
  shield: { Icon: ShieldIcon, className: "h-auto w-[34px]" },
  bars: { Icon: BarChartIcon, className: "h-auto w-[27px]" },
};

export function CoreValues() {
  const { eyebrow, title, description, items } = ABOUT_CORE_VALUES_CONTENT;

  return (
    <section
      aria-labelledby="core-values-heading"
      className="w-full bg-white pb-16 pt-4 sm:pb-20 sm:pt-6 lg:pb-[clamp(32px,5.5dvh,80px)] lg:pt-[clamp(12px,2.4dvh,32px)]"
    >
      <Container>
        <Reveal id="core-values-heading" className="max-w-[820px]">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            subtitle={description}
            className="lg:gap-[clamp(8px,1.6dvh,16px)]"
            titleClassName="max-w-[600px] lg:text-[clamp(26px,4dvh,40px)]"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-[clamp(20px,3.4dvh,44px)] lg:grid-cols-3 lg:gap-x-8 lg:gap-y-5">
          {items.map((item, index) => {
            const { Icon, className } = VALUE_ICONS[item.icon];
            return (
              <Reveal key={item.id} delay={index * 60} className="h-full">
                <Card className="flex h-full min-h-[220px] flex-col rounded-[14px] border-[#0088FF]/40 bg-white p-6 lg:min-h-[clamp(210px,29dvh,255px)] lg:p-[26px]">
                  <div className="flex h-[42px] items-center text-[#0072BC]">
                    <Icon className={className} />
                  </div>
                  <h3 className="mt-3 font-poppins text-[18px] font-semibold leading-[1.3] text-navy sm:text-[20px] lg:text-[clamp(18px,2.4dvh,21px)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-[290px] text-[14px] leading-[1.55] text-muted">
                    {item.description}
                  </p>
                  <div className="mt-auto pt-5">
                    <div className="border-t border-dashed border-[#0088FF]/30" />
                    <p className="mt-3 text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-[#0369A1]">
                      {item.tag}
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
