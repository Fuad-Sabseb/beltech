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
      className="w-full bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(110px,14.42vw,215px)]"
    >
      <div className="mx-auto w-full max-w-[1394px] px-5 sm:px-8 lg:px-10">
        <Reveal id="beltech-impact-heading" className="max-w-[1120px]">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            className="!gap-[21px]"
            eyebrowClassName="!text-[16px] sm:!text-[20px] lg:!text-[clamp(22px,2.01vw,30px)] !font-bold !leading-[1.21] !tracking-[1.56px] !normal-case"
            titleClassName="font-open-sans !text-[#0F172A] lg:!text-[clamp(30px,3.22vw,48px)] !font-bold !leading-[1.15]"
          />
        </Reveal>

        <div className="mt-10 flex flex-col gap-5 sm:mt-12 lg:mt-[clamp(32px,3.82vw,57px)] lg:gap-[19px]">
          {/* Top row: 942 + 353, gap 19 */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,942fr)_minmax(0,353fr)] lg:gap-[19px]">
            {topRow.map((item, index) => {
              const isWide = item.span === "wide";
              return (
                <Reveal key={item.id} delay={index * 80} className="h-full">
                  <Card
                    className={`relative flex h-full min-h-[200px] flex-col justify-center overflow-hidden rounded-[16px] border-primary bg-white p-6 sm:p-8 lg:min-h-[294px] lg:p-[32px] ${
                      isWide ? "sm:pr-[220px] lg:pr-[280px]" : "sm:pb-[96px]"
                    }`}
                  >
                    {isWide ? (
                      <Image
                        src="/images/impact-africa.png"
                        alt=""
                        aria-hidden="true"
                        width={756}
                        height={747}
                        className="pointer-events-none hidden sm:block sm:absolute sm:right-6 sm:top-1/2 sm:h-auto sm:w-[190px] sm:-translate-y-1/2 sm:object-contain lg:right-8 lg:w-[235px]"
                      />
                    ) : (
                      <Image
                        src="/images/impact-stock.png"
                        alt=""
                        aria-hidden="true"
                        width={450}
                        height={336}
                        className="pointer-events-none hidden sm:block sm:absolute sm:bottom-3 sm:right-3 sm:h-auto sm:w-[125px] sm:object-contain"
                      />
                    )}
                    <div className="relative z-10 max-w-[563px]">
                      <h3
                        className={
                          item.id === "african-focus"
                            ? "font-roboto text-[22px] font-semibold leading-[1.35] text-primary sm:text-[26px] lg:text-[28px]"
                            : "text-[22px] font-semibold leading-[1.2] text-primary sm:text-[26px] lg:text-[28px]"
                        }
                      >
                        {item.title}
                      </h3>
                      <p className="mt-4 text-[14px] leading-[1.85] text-[#2C2C2C]">
                        {item.description}
                      </p>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>

          {/* Bottom row: 379 / 537 / 345, gap 24 */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-[minmax(0,379fr)_minmax(0,537fr)_minmax(0,345fr)] lg:gap-[24px]">
            {bottomRow.map((item, index) => {
              const Icon = IMPACT_ICONS[item.icon];
              return (
                <Reveal
                  key={item.id}
                  delay={(topRow.length + index) * 80}
                  className="h-full"
                >
                  <Card className="flex h-full flex-col gap-4 rounded-[16px] border-primary bg-white p-6 sm:p-8 lg:min-h-[279px] lg:p-[32px]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-[22px] font-semibold leading-[1.2] text-primary sm:text-[24px] lg:text-[28px]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.85] text-[#2C2C2C]">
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
