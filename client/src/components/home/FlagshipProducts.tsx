import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FLAGSHIP_PRODUCTS_CONTENT } from "@/data/home";

const PRODUCT_REVEAL: Record<string, { x: string; duration: number }> = {
  "ethiopian-hrms": { x: "calc(var(--anim-200) * -1)", duration: 1050 },
  "yes-pos": { x: "var(--anim-200)", duration: 750 },
  carecentral: { x: "calc(var(--anim-200) * -1)", duration: 1350 },
  school360: { x: "var(--anim-200)", duration: 750 },
};

export function FlagshipProducts() {
  const { eyebrow, title, subtitle, cta, items } = FLAGSHIP_PRODUCTS_CONTENT;

  return (
    <section
      aria-labelledby="flagship-products-heading"
      className="w-full overflow-x-clip bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(80px,8.92vw,133px)]"
    >
      <div className="mx-auto grid w-full max-w-[1422px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,493fr)_minmax(0,800fr)] lg:gap-[clamp(24px,3.29vw,49px)] lg:px-10">
        {/* Left heading + CTA */}
        <div className="flex max-w-[493px] flex-col items-start lg:pt-[clamp(32px,4.43vw,66px)]">
          <div id="flagship-products-heading" className="w-full">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              className="!gap-3"
              eyebrowClassName="!text-[16px] sm:!text-[20px] lg:!text-[clamp(22px,2.01vw,30px)] !font-semibold !leading-[1.2] !tracking-[1.2px] !normal-case"
              titleClassName="lg:!text-[clamp(32px,3.22vw,48px)] !font-bold !leading-[1.1] !tracking-[-0.9px] !text-[#020617]"
            />
          </div>
          <p className="mt-[20px] max-w-[376px] text-[16px] leading-[1.625] text-[#475569]">
            {subtitle}
          </p>
          <Link
            href={cta.href}
            className="mt-[30px] inline-flex items-center gap-2 rounded-sm text-[14px] font-semibold leading-[1.43] text-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>{cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Right 2x2 product grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-6">
          {items.map((product, index) => {
            const motion = PRODUCT_REVEAL[product.id] ?? {
              x: "0px",
              duration: 550,
            };
            return (
              <Reveal
                key={product.id}
                x={motion.x}
                y="0px"
                duration={motion.duration}
                delay={0}
                className="h-full"
              >
                <Card
                  className={`flex h-full flex-col justify-between gap-6 rounded-[24px] border-[#0078B7]/80 bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.05)] transition-colors hover:border-primary lg:p-[32px] ${
                    index < 2 ? "lg:min-h-[336px]" : "lg:min-h-[359px]"
                  }`}
                >
                <div className="flex flex-col gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.55px] text-primary leading-[1.5]">
                    {product.category}
                  </p>

                  <div className="flex min-h-[64px] items-center">
                    {product.logo ? (
                      <Image
                        src={product.logo.src}
                        alt={product.logo.alt}
                        width={product.logo.width}
                        height={product.logo.height}
                        className={product.logo.className}
                      />
                    ) : (
                      <div className="flex items-center gap-2.5 text-primary">
                        <Users className="h-9 w-9" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <h3 className="text-[20px] font-bold leading-[1.4] tracking-[-0.5px] text-[#020617]">
                    {product.title}
                  </h3>
                  <p className="text-[14px] leading-[1.625] text-[#64748B]">
                    {product.description}
                  </p>
                </div>

                <div className="flex justify-end">
                  <Link
                    href={product.href}
                    aria-label={`Explore ${product.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border-[0.8px] border-[#E2E8F0] text-[#94A3B8] transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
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
