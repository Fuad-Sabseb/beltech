import Image from "next/image";
import {
  Award,
  FolderCog,
  Globe,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BELTECH_IMPACT_CONTENT, type ImpactCardItem } from "@/data/home";

const IMPACT_ICONS: Record<ImpactCardItem["icon"], typeof Globe> = {
  globe: Globe,
  "trending-up": TrendingUp,
  award: Award,
  lightbulb: Lightbulb,
  "folder-cog": FolderCog,
};

export function BeltechImpact() {
  const { eyebrow, title, topRow, bottomRow } = BELTECH_IMPACT_CONTENT;

  return (
    <section
      aria-labelledby="beltech-impact-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(20px,3.6dvh,56px)]"
    >
      <Container>
        <Reveal id="beltech-impact-heading" className="max-w-3xl">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            className="lg:gap-[clamp(6px,1.1dvh,15px)]"
            titleClassName="lg:text-[clamp(26px,4dvh,42px)]"
          />
        </Reveal>

        <div className="mt-8 flex flex-col gap-4 lg:mt-[clamp(14px,2.5dvh,36px)] lg:gap-[clamp(12px,1.8dvh,20px)]">
          {/* Top row: 2/3 + 1/3 */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-[clamp(12px,1.8dvh,20px)]">
            {topRow.map((item, index) => {
              const isWide = item.span === "wide";
              return (
                <Reveal key={item.id} delay={index * 80} className="h-full">
                  <Card
                    className="relative flex h-full min-h-[170px] flex-col justify-center overflow-hidden rounded-2xl border-primary/35 p-5 sm:p-6 lg:min-h-[clamp(120px,18dvh,180px)] lg:p-[clamp(14px,2.2dvh,24px)]"
                  >
                  {isWide ? (
                    <Image
                      src="/images/impact-africa.png"
                      alt=""
                      aria-hidden="true"
                      width={756}
                      height={747}
                      className="pointer-events-none absolute right-3 top-1/2 h-auto w-[32%] min-w-[140px] max-w-[235px] -translate-y-1/2 object-contain sm:right-6 lg:right-8 lg:max-w-[clamp(130px,22dvh,220px)]"
                    />
                  ) : (
                    <Image
                      src="/images/impact-stock.png"
                      alt=""
                      aria-hidden="true"
                      width={450}
                      height={336}
                      className="pointer-events-none absolute bottom-2 right-2 h-auto w-[36%] min-w-[110px] max-w-[140px] object-contain sm:right-3"
                    />
                  )}
                  <div className="relative z-10 max-w-[520px]">
                    <h3
                      className={
                        item.id === "african-focus"
                          ? "text-[18px] font-semibold leading-[1.6] text-primary sm:text-[20px] font-roboto lg:text-[clamp(16px,2.2dvh,20px)]"
                          : "text-[18px] font-semibold leading-[1.25] text-primary sm:text-[20px] lg:text-[clamp(16px,2.2dvh,20px)]"
                      }
                    >
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-text sm:text-[15px] lg:mt-[clamp(6px,1.2dvh,12px)] lg:text-[clamp(14px,1.8dvh,15px)]">
                      {item.description}
                    </p>
                  </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>

          {/* Bottom row: 3 equal cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-[clamp(12px,1.8dvh,20px)]">
            {bottomRow.map((item, index) => {
              const Icon = IMPACT_ICONS[item.icon];
              return (
                <Reveal
                  key={item.id}
                  delay={(topRow.length + index) * 80}
                  className="h-full"
                >
                  <Card
                    className="flex h-full flex-col gap-3 rounded-2xl border-primary/35 p-5 sm:p-6 lg:gap-[clamp(8px,1.2dvh,12px)] lg:p-[clamp(14px,2.2dvh,24px)]"
                  >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[18px] font-semibold leading-[1.25] text-primary sm:text-[20px] lg:text-[clamp(16px,2.2dvh,20px)]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-text sm:text-[15px] lg:text-[clamp(14px,1.8dvh,15px)]">
                    {item.description}
                  </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
