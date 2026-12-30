import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HERO_CONTENT } from "@/data/home";

const GLASS_TILE_STYLE = {
  backgroundImage:
    "linear-gradient(183deg, rgba(0, 120, 183, 0.7) -96.84%, rgba(255, 255, 255, 0) 130.25%)",
};

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-motion relative w-full overflow-x-clip bg-primary/5"
    >
      {/* Decorative translucent tiles (left) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -left-14 bottom-10 lg:left-0 lg:bottom-12"
      >
        <div
          className="h-[110px] w-[106px] lg:h-[131px] lg:w-[127px] rounded-[23px] border-2 border-white backdrop-blur-[3px] -translate-x-8"
          style={GLASS_TILE_STYLE}
        />
        <div
          className="h-[110px] w-[106px] lg:h-[131px] lg:w-[127px] rounded-[23px] border-2 border-white backdrop-blur-[3px] translate-x-16 -mt-4 rotate-180"
          style={GLASS_TILE_STYLE}
        />
      </div>

      {/* Decorative translucent tiles (right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -right-14 top-10 lg:right-0 lg:top-14"
      >
        <div
          className="animate-hero-float-delayed h-[110px] w-[106px] lg:h-[131px] lg:w-[127px] rounded-[23px] border-2 border-white backdrop-blur-[3px] translate-x-6"
          style={GLASS_TILE_STYLE}
        />
        <div
          className="animate-hero-float h-[110px] w-[106px] lg:h-[131px] lg:w-[127px] rounded-[23px] border-2 border-white backdrop-blur-[3px] -translate-x-20 -mt-6 rotate-180"
          style={GLASS_TILE_STYLE}
        />
      </div>

      <Container className="relative flex min-h-[460px] flex-col items-center justify-center py-20 text-center sm:min-h-[520px] lg:min-h-[clamp(420px,74dvh,560px)] lg:py-[clamp(28px,6dvh,96px)]">
        <div className="animate-hero-drop flex flex-col items-center gap-[14px]">
          <h1
            id="hero-heading"
            className="max-w-[1000px] text-[32px] font-medium leading-[1.15] tracking-[-0.8px] text-black sm:text-[42px] sm:tracking-[-1.2px] lg:text-[clamp(36px,6.2dvh,52px)] lg:tracking-[-1.6px] font-poppins"
          >
            {HERO_CONTENT.title}
          </h1>
          <p className="max-w-[700px] text-[16px] font-normal leading-[1.7] text-text sm:text-[17px] lg:text-[clamp(14px,2.2dvh,17px)]">
            {HERO_CONTENT.subtitle}
          </p>
        </div>

        <div className="animate-hero-drop-buttons mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4 lg:mt-[clamp(18px,3.5dvh,32px)]">
          <Button
            href={HERO_CONTENT.primaryCta.href}
            className="w-full sm:w-auto"
          >
            {HERO_CONTENT.primaryCta.label}
          </Button>
          <Button
            href={HERO_CONTENT.secondaryCta.href}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            {HERO_CONTENT.secondaryCta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
