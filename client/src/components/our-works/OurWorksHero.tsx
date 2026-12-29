import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { OUR_WORKS_HERO_CONTENT } from "@/data/our-works";

const LIGHT_TILE_STYLE = {
  backgroundImage: "linear-gradient(135deg, #f3f8fc 0%, #ffffff 100%)",
};

const BLUE_TILE_STYLE = {
  backgroundImage: "linear-gradient(135deg, #0078b7 0%, #00669d 100%)",
};

export function OurWorksHero() {
  const { titleLead, titleAccent, subtitle, primaryCta, secondaryCta, tiles } =
    OUR_WORKS_HERO_CONTENT;

  return (
    <section
      aria-labelledby="our-works-hero-heading"
      className="w-full bg-white"
    >
      <Container className="grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-12 lg:py-24">
        <div className="max-w-[600px]">
          <h1
            id="our-works-hero-heading"
            className="font-poppins text-[30px] font-semibold leading-[1.12] tracking-[-0.6px] text-navy sm:text-[42px] sm:tracking-[-1.2px] lg:text-[62px] lg:leading-[1.08] lg:tracking-[-2px]"
          >
            {titleLead}
            <br />
            <span className="text-primary">{titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-[520px] font-poppins text-[16px] leading-[1.7] text-muted sm:text-[18px]">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <Button
              href={primaryCta.href}
              className="w-full font-poppins sm:w-auto"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href={secondaryCta.href}
              variant="secondary"
              className="w-full font-poppins sm:w-auto"
            >
              {secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="grid w-full max-w-[440px] grid-cols-1 gap-4 justify-self-center sm:grid-cols-2 sm:gap-[18px] sm:pb-7 lg:justify-self-end">
          {tiles.map((tile, index) => {
            const isHighlighted = Boolean(tile.highlighted);
            return (
              <Card
                key={tile.id}
                variant={isHighlighted ? "primary" : "default"}
                style={isHighlighted ? BLUE_TILE_STYLE : LIGHT_TILE_STYLE}
                className={`flex flex-col justify-start gap-2.5 rounded-[24px] p-5 sm:aspect-square ${
                  index % 2 === 1 ? "sm:translate-y-7" : ""
                } ${
                  isHighlighted
                    ? "border-transparent text-white shadow-[0_16px_36px_-14px_rgba(0,120,183,0.45)]"
                    : "border-primary/10 text-primary shadow-[0_16px_36px_-20px_rgba(16,31,56,0.2)]"
                }`}
              >
                <h2
                  className={`font-poppins text-[13px] font-semibold leading-[1.4] ${
                    isHighlighted ? "text-white" : "text-primary"
                  }`}
                >
                  {tile.title}
                </h2>
                <ul
                  className={`flex list-disc flex-col gap-1 pl-4 font-poppins text-[12px] font-medium leading-[1.45] ${
                    isHighlighted ? "text-white/95" : "text-primary"
                  }`}
                >
                  {tile.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
