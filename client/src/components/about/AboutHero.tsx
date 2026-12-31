import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ABOUT_HERO_CONTENT } from "@/data/about";

const HERO_GLOW =
  "radial-gradient(ellipse 55% 60% at 50% 48%, #d7e9f3 0%, rgba(237, 244, 250, 0.72) 38%, rgba(237, 244, 250, 0) 78%)";

export function AboutHero() {
  const { eyebrow, titleLead, titleAccent, subtitle, primaryCta, secondaryCta } =
    ABOUT_HERO_CONTENT;

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative w-full overflow-hidden bg-[#edf4fa]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: HERO_GLOW }}
      />

      <Container className="relative flex min-h-[380px] flex-col justify-center py-16 sm:min-h-[440px] sm:py-20 lg:min-h-[clamp(420px,78dvh,620px)] lg:py-[clamp(32px,6dvh,80px)]">
        <div className="max-w-[860px]">
          <p className="text-[13px] font-semibold uppercase leading-[1.4] tracking-[0.1em] text-primary sm:text-[14px]">
            {eyebrow}
          </p>

          <h1
            id="about-hero-heading"
            className="mt-4 max-w-[840px] font-poppins text-[30px] font-semibold leading-[1.15] tracking-[-0.8px] text-navy sm:text-[40px] sm:tracking-[-1.2px] lg:mt-[clamp(10px,1.8dvh,18px)] lg:text-[clamp(32px,5.2dvh,48px)] lg:leading-[1.12] lg:tracking-[-1.4px]"
          >
            {titleLead}{" "}
            <span className="text-primary">{titleAccent}</span>
          </h1>

          <p className="mt-5 max-w-[620px] text-[15px] leading-[1.7] text-muted sm:mt-6 sm:text-[16px] lg:mt-[clamp(14px,2.4dvh,24px)] lg:text-[clamp(14px,2.1dvh,16px)]">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4 lg:mt-[clamp(18px,3.4dvh,34px)]">
            <Button href={primaryCta.href} className="w-full sm:w-auto">
              <span>{primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href={secondaryCta.href}
              variant="secondary"
              className="w-full sm:w-auto"
            >
              {secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
