import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DEMO_CTA_CONTENT } from "@/data/home";

export function DemoCta() {
  return (
    <section
      aria-labelledby="demo-cta-heading"
      className="w-full bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(96px,11.74vw,175px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <Reveal className="relative mx-auto flex min-h-[260px] w-full max-w-[1120px] flex-col items-center justify-center overflow-hidden rounded-[15px] bg-primary px-6 py-12 text-center text-white sm:min-h-[300px] sm:px-12 sm:py-14 lg:min-h-[342px] lg:px-[140px]">
          {/* Decorative watermarked logos */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-[210px] overflow-hidden md:block lg:w-[270px]"
          >
            <Image
              src="/images/beltech-logo.png"
              alt=""
              width={293}
              height={148}
              className="absolute left-0 top-1/2 h-[85%] w-auto max-w-none -translate-x-1/4 -translate-y-1/2 object-contain opacity-[0.16] brightness-0 invert"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[210px] overflow-hidden md:block lg:w-[270px]"
          >
            <Image
              src="/images/beltech-logo.png"
              alt=""
              width={293}
              height={148}
              className="absolute right-0 top-1/2 h-[85%] w-auto max-w-none translate-x-1/4 -translate-y-1/2 object-contain opacity-[0.16] brightness-0 invert"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-8 lg:gap-[38px]">
            <h2
              id="demo-cta-heading"
              className="max-w-[752px] text-[18px] font-semibold leading-[1.21] uppercase text-white sm:text-[22px] lg:text-[24px]"
            >
              {DEMO_CTA_CONTENT.title}
            </h2>

            <div>
              <Button
                href={DEMO_CTA_CONTENT.ctaHref}
                variant="secondary"
                className="h-[45px] min-w-[224px] rounded-[10px] border-0 bg-white px-4 text-[14.9px] font-semibold text-primary hover:bg-white/90"
              >
                <span>{DEMO_CTA_CONTENT.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
