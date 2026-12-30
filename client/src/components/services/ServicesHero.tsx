import {
  ArrowRight,
  ChartLine,
  GraduationCap,
  LayoutGrid,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import {
  SERVICES_HERO_CONTENT,
  type ServicesHeroTileIcon,
} from "@/data/services";

const TILE_ICONS: Record<ServicesHeroTileIcon, typeof Zap> = {
  chart: ChartLine,
  grid: LayoutGrid,
  zap: Zap,
  graduation: GraduationCap,
};

const LIGHT_TILE_STYLE = {
  backgroundImage: "linear-gradient(135deg, #f3f8fc 0%, #ffffff 100%)",
};

const BLUE_TILE_STYLE = {
  backgroundImage: "linear-gradient(135deg, #3f86be 0%, #2c6f9f 100%)",
};

export function ServicesHero() {
  const {
    titleLead,
    titleAccent,
    subtitle,
    primaryCta,
    secondaryCta,
    tiles,
  } = SERVICES_HERO_CONTENT;

  return (
    <section aria-labelledby="services-hero-heading" className="w-full bg-white">
      <Container className="grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-12 lg:py-[clamp(24px,5dvh,80px)]">
        <div className="max-w-[640px]">
          <h1
            id="services-hero-heading"
            className="text-[30px] font-semibold leading-[1.12] tracking-[-0.6px] text-navy sm:text-[42px] sm:tracking-[-1.2px] lg:text-[clamp(36px,6.2dvh,62px)] lg:leading-[1.08] lg:tracking-[-2px] font-poppins"
          >
            {titleLead}
            <br />
            <span className="text-primary">{titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-[500px] text-[16px] leading-[1.7] text-muted sm:text-[17px] lg:mt-[clamp(14px,2.5dvh,24px)] lg:text-[clamp(14px,2.1dvh,17px)] font-poppins">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4 lg:mt-[clamp(18px,3.5dvh,36px)]">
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

        <div className="grid w-full max-w-[434px] grid-cols-2 justify-self-center gap-[18px] pb-7 lg:max-w-[clamp(290px,48dvh,434px)] lg:justify-self-end lg:gap-[clamp(10px,1.8dvh,18px)]">
          {tiles.map((tile, index) => {
            const Icon = TILE_ICONS[tile.icon];
            return (
              <Card
                key={tile.id}
                variant={tile.highlighted ? "primary" : "default"}
                style={tile.highlighted ? BLUE_TILE_STYLE : LIGHT_TILE_STYLE}
                className={`flex aspect-square flex-col items-start justify-between rounded-[28px] p-[25px] ${
                  index % 2 === 1 ? "translate-y-7" : ""
                } ${
                  tile.highlighted
                    ? "border-transparent text-white shadow-[0_16px_36px_-14px_rgba(0,120,183,0.45)]"
                    : "border-primary/10 text-primary shadow-[0_16px_36px_-20px_rgba(16,31,56,0.2)]"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="text-[16px] font-semibold leading-[1.5] font-poppins">{tile.label}</span>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
