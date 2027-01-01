import { Button } from "@/components/ui/Button";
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
        className="animate-hero-left-tiles pointer-events-none hidden xl:block absolute -left-24 bottom-10 lg:bottom-12"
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
        className="animate-hero-right-tiles pointer-events-none hidden xl:block absolute -right-24 top-10 lg:top-14"
      >
        <div
          className="h-[110px] w-[106px] lg:h-[131px] lg:w-[127px] rounded-[23px] border-2 border-white backdrop-blur-[3px] translate-x-6"
          style={GLASS_TILE_STYLE}
        />
        <div
          className="h-[110px] w-[106px] lg:h-[131px] lg:w-[127px] rounded-[23px] border-2 border-white backdrop-blur-[3px] -translate-x-20 -mt-6 rotate-180"
          style={GLASS_TILE_STYLE}
        />
      </div>

      <div className="relative mx-auto flex min-h-[460px] w-full max-w-[1283px] flex-col items-center justify-center px-5 py-20 text-center sm:min-h-[520px] sm:px-8 lg:min-h-[min(726px,calc(100dvh-75px))] lg:px-10 lg:py-16">
        <div className="animate-hero-drop flex flex-col items-center gap-[14px]">
          <h1
            id="hero-heading"
            className="max-w-[1203px] font-poppins text-[32px] font-medium leading-[1.15] tracking-[-0.8px] text-black sm:text-[42px] sm:tracking-[-1.2px] lg:text-[clamp(40px,4.5vw,60px)] lg:tracking-[-1.6px] min-[1440px]:text-[60px] min-[1440px]:tracking-[-2px]"
          >
            {HERO_CONTENT.title}
          </h1>
          <p className="max-w-[777px] text-[16px] font-normal leading-[1.7] text-text sm:text-[17px] lg:text-[18px]">
            {HERO_CONTENT.subtitle}
          </p>
        </div>

        <div className="animate-hero-drop-buttons mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <Button
            href={HERO_CONTENT.primaryCta.href}
            className="w-full sm:w-auto"
          >
            {HERO_CONTENT.primaryCta.label}
          </Button>
          <Button
            href={HERO_CONTENT.secondaryCta.href}
            variant="secondary"
            className="w-full sm:w-auto !border-[1.5px] !border-text"
          >
            {HERO_CONTENT.secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
