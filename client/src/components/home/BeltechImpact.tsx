import Image from "next/image";
import {
  Award,
  FolderCog,
  Globe,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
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
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal id="beltech-impact-heading" className="max-w-4xl">
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <div className="mt-10 flex flex-col gap-6 lg:mt-12">
          {/* Top row: 2/3 + 1/3 */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            {topRow.map((item, index) => {
              const isWide = item.span === "wide";
              return (
                <Reveal key={item.id} delay={index * 80} className="h-full">
                  <Card
                    className="relative flex h-full min-h-[220px] flex-col justify-center overflow-hidden rounded-2xl border-primary/35 p-6 sm:p-8 lg:min-h-[250px]"
                  >
                  {isWide ? (
                    <Image
                      src="/images/impact-africa.png"
                      alt=""
                      aria-hidden="true"
                      width={756}
                      height={747}
                      className="pointer-events-none absolute right-3 top-1/2 h-auto w-[32%] min-w-[140px] max-w-[235px] -translate-y-1/2 object-contain sm:right-6 lg:right-8"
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
                          ? "text-[20px] font-semibold leading-[1.86] text-primary sm:text-[22px] font-roboto"
                          : "text-[20px] font-semibold leading-[1.21] text-primary sm:text-[22px]"
                      }
                    >
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-text sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>

          {/* Bottom row: 3 equal cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {bottomRow.map((item, index) => {
              const Icon = IMPACT_ICONS[item.icon];
              return (
                <Reveal
                  key={item.id}
                  delay={(topRow.length + index) * 80}
                  className="h-full"
                >
                  <Card
                    className="flex h-full flex-col gap-4 rounded-2xl border-primary/35 p-6 sm:p-8"
                  >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-[20px] font-semibold leading-[1.21] text-primary sm:text-[22px]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-text sm:text-[15px]">
                    {item.description}
                  </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
