import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DEMO_CTA_CONTENT } from "@/data/home";

export function DemoCta() {
  return (
    <section
      aria-labelledby="demo-cta-heading"
      className="w-full bg-white pb-16 pt-4 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <Reveal className="relative flex flex-col items-center justify-center gap-6 overflow-hidden rounded-2xl bg-primary px-6 py-16 text-center text-white sm:px-12 sm:py-20 lg:py-24">
          {/* Decorative hexagon watermarks */}
          <Image
            src="/images/beltech-logo.png"
            alt=""
            width={360}
            height={360}
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 top-1/2 hidden h-80 w-80 -translate-y-1/2 object-contain opacity-[0.14] brightness-0 invert md:block lg:h-[360px] lg:w-[360px]"
          />
          <Image
            src="/images/beltech-logo.png"
            alt=""
            width={360}
            height={360}
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-1/2 hidden h-80 w-80 -translate-y-1/2 object-contain opacity-[0.14] brightness-0 invert md:block lg:h-[360px] lg:w-[360px]"
          />

          <h2
            id="demo-cta-heading"
            className="relative z-10 max-w-3xl text-[20px] font-semibold uppercase tracking-wide text-white sm:text-[24px] lg:text-[28px]"
          >
            {DEMO_CTA_CONTENT.title}
          </h2>

          <div className="relative z-10">
            <Button
              href={DEMO_CTA_CONTENT.ctaHref}
              variant="secondary"
              className="h-[46px] rounded-xl border-white bg-white px-6 text-[14px] font-semibold text-primary hover:bg-white/90"
            >
              <span>{DEMO_CTA_CONTENT.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
