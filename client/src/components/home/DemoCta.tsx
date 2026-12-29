import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DEMO_CTA_CONTENT } from "@/data/home";

export function DemoCta() {
  return (
    <section
      aria-labelledby="demo-cta-heading"
      className="w-full bg-white pb-16 pt-4 sm:pb-20 lg:pb-24"
    >
      <Container>
        <Reveal className="relative overflow-hidden rounded-2xl bg-primary py-10 text-center text-white sm:py-12 lg:py-14">
          {/* Decorative watermarked logos */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[190px] overflow-hidden md:block lg:w-[210px]"
          >
            <Image
              src="/images/beltech-logo.png"
              alt=""
              width={293}
              height={148}
              className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 object-contain opacity-[0.16] brightness-0 invert"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[190px] overflow-hidden md:block lg:w-[210px]"
          >
            <Image
              src="/images/beltech-logo.png"
              alt=""
              width={293}
              height={148}
              className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 object-contain opacity-[0.16] brightness-0 invert"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-5 px-6 md:px-[200px] lg:px-[222px]">
          <h2
            id="demo-cta-heading"
            className="max-w-[620px] text-[18px] font-semibold uppercase tracking-wide text-white sm:text-[22px] lg:text-[24px]"
          >
            {DEMO_CTA_CONTENT.title}
          </h2>

          <div>
            <Button
              href={DEMO_CTA_CONTENT.ctaHref}
              variant="secondary"
              className="h-[46px] rounded-xl border-white bg-white px-6 text-[14px] font-semibold text-primary hover:bg-white/90"
            >
              <span>{DEMO_CTA_CONTENT.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
