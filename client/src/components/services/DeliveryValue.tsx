import {
  ChartLine,
  CodeXml,
  GraduationCap,
  LayoutGrid,
  Zap,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  SERVICES_VALUE_CONTENT,
  type ServiceValueIcon,
} from "@/data/services";

const VALUE_ICONS: Record<ServiceValueIcon, typeof Zap> = {
  chart: ChartLine,
  grid: LayoutGrid,
  code: CodeXml,
  graduation: GraduationCap,
  zap: Zap,
};

export function DeliveryValue() {
  const { eyebrow, title, items } = SERVICES_VALUE_CONTENT;

  return (
    <section
      aria-labelledby="delivery-value-heading"
      className="w-full overflow-x-clip bg-white pb-16 sm:pb-20 lg:pb-[clamp(24px,4.5dvh,64px)]"
    >
      <Container>
        <p className="text-[14px] font-semibold uppercase leading-tight tracking-[0.1em] text-primary">
          {eyebrow}
        </p>
        <h2
          id="delivery-value-heading"
          className="mt-3 max-w-[1000px] text-[26px] font-semibold leading-tight text-black sm:text-[32px] lg:mt-[clamp(8px,1.4dvh,16px)] lg:text-[clamp(26px,4dvh,42px)]"
        >
          {title}
        </h2>

        <div className="mx-auto mt-10 grid max-w-[1088px] grid-cols-1 gap-4 md:grid-cols-2 lg:mt-[clamp(16px,2.8dvh,44px)] lg:grid-cols-6 lg:gap-[clamp(10px,1.6dvh,16px)]">
          {items.map((item, index) => {
            const Icon = VALUE_ICONS[item.icon];
            const isWide = item.layout === "wide";
            const motionClass =
              index === 0
                ? "animate-delivery-split-left"
                : index === 1
                  ? "animate-delivery-split-right"
                  : "animate-delivery-row-settle";

            return (
              <Reveal
                key={item.id}
                variant="fade"
                y="0px"
                delay={index * 70}
                duration={750}
                className={`h-full md:col-span-1 ${
                  isWide ? "lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <div className={`h-full ${motionClass}`}>
                <Card
                  className={`flex h-full flex-col rounded-2xl border-primary/40 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary ${
                    isWide
                      ? "px-6 pb-6 pt-4 lg:min-h-[clamp(140px,21dvh,209px)] lg:px-5 lg:pb-[clamp(12px,2dvh,24px)] lg:pt-[clamp(10px,1.6dvh,16px)]"
                      : "min-h-[186px] justify-between p-6 lg:min-h-[clamp(125px,19dvh,186px)] lg:p-[clamp(12px,2dvh,24px)]"
                  }`}
                >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/5 bg-[linear-gradient(135deg,#ffffff_0%,#f3f8fc_100%)] shadow-[0_8px_18px_-12px_rgba(16,31,56,0.25)]">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </span>

                <div className={isWide ? "mt-4" : ""}>
                  <h3
                    className={`font-bold text-navy font-plus-jakarta-sans ${
                      isWide
                        ? "text-[18px] leading-[1.56]"
                        : "text-[16px] leading-[1.5]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.43] text-[#4A5567]">
                    {item.description}
                  </p>

                  {item.tags ? (
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Capabilities">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-[rgba(156,196,221,0.4)] px-[13px] py-[5px] text-[13px] leading-[1.5] text-[#081C2B] font-poppins"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                </Card>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
