import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  FileText,
  Globe,
  Layers,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_PLATFORM_CONTENT, type WhyPlatformTile } from "@/data/home";

const TILE_ICONS: Record<WhyPlatformTile["icon"], typeof Globe> = {
  "check-circle": CheckCircle2,
  "trending-up": TrendingUp,
  "file-text": FileText,
  users: Users,
  "book-open": BookOpen,
  layers: Layers,
  box: Box,
  globe: Globe,
};

function FeatureTile({
  tile,
  delay = 0,
}: {
  tile: WhyPlatformTile;
  delay?: number;
}) {
  const Icon = TILE_ICONS[tile.icon];
  const isBlue = tile.tone === "blue";

  return (
    <Reveal delay={delay}>
      <Card
        variant={isBlue ? "primary" : "default"}
        className={`flex aspect-square flex-col items-center justify-center gap-3 rounded-[20px] p-4 text-center shadow-[0_12px_32px_-8px_rgba(16,31,56,0.12)] sm:p-5 lg:gap-[clamp(6px,1.2dvh,12px)] lg:p-[clamp(10px,1.8dvh,20px)] ${
          isBlue ? "border-primary" : "border-black/5 text-primary"
        }`}
      >
        <Icon
          className={`h-7 w-7 shrink-0 stroke-[1.75] lg:h-[clamp(20px,3dvh,28px)] lg:w-[clamp(20px,3dvh,28px)] ${
            isBlue ? "text-white" : "text-primary"
          }`}
          aria-hidden="true"
        />
        <span
          className={`text-[13px] font-medium leading-[1.5] sm:text-[14px] lg:text-[clamp(12px,1.5dvh,14px)] font-poppins ${
            isBlue ? "text-white" : "text-primary"
          }`}
        >
          {tile.label}
        </span>
      </Card>
    </Reveal>
  );
}

function GhostTile({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className={`why-ghost-tile aspect-square rounded-[20px] border border-primary/[0.05] ${
        position === "top"
          ? "bg-gradient-to-b from-transparent to-primary/[0.03]"
          : "bg-gradient-to-t from-transparent to-primary/[0.03]"
      }`}
    />
  );
}

export function WhyPlatform() {
  const tiles = WHY_PLATFORM_CONTENT.tiles;
  const col1 = tiles.filter((tile) => tile.column === 1);
  const col2 = tiles.filter((tile) => tile.column === 2);
  const col3 = tiles.filter((tile) => tile.column === 3);
  const tileDelay = (tile: WhyPlatformTile) =>
    tiles.findIndex((item) => item.id === tile.id) * 80;

  return (
    <section
      aria-labelledby="why-platform-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(20px,3.8dvh,56px)]"
    >
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-[clamp(28px,5dvh,56px)]">
        {/* Left copy */}
        <Reveal className="flex flex-col items-start gap-6 lg:gap-[clamp(14px,2.4dvh,24px)]">
          <div id="why-platform-heading">
            <SectionHeading
              eyebrow={WHY_PLATFORM_CONTENT.eyebrow}
              title={WHY_PLATFORM_CONTENT.title}
              className="lg:gap-[clamp(8px,1.4dvh,15px)]"
              titleClassName="lg:text-[clamp(28px,4.4dvh,42px)]"
            />
          </div>
          <p className="max-w-[513px] text-[17px] leading-[1.55] text-text font-poppins font-light sm:text-[18px] lg:text-[clamp(14px,2.1dvh,18px)]">
            {WHY_PLATFORM_CONTENT.description}
          </p>
          <Link
            href={WHY_PLATFORM_CONTENT.cta.href}
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
          >
            <span>{WHY_PLATFORM_CONTENT.cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Right tiles: 2-col stacked grid on small screens, staggered 3-col on sm+ */}
        <div className="grid grid-cols-2 gap-4 sm:hidden">
          {tiles.map((tile, index) => (
            <FeatureTile key={tile.id} tile={tile} delay={index * 80} />
          ))}
        </div>

        <div className="hidden sm:grid sm:grid-cols-3 sm:items-center sm:gap-5 lg:mx-auto lg:w-full lg:max-w-[clamp(350px,54dvh,500px)] lg:gap-[clamp(10px,1.8dvh,20px)]">
          <div className="flex flex-col gap-5 lg:gap-[clamp(10px,1.8dvh,20px)]">
            <GhostTile position="top" />
            {col1.map((tile) => (
              <FeatureTile key={tile.id} tile={tile} delay={tileDelay(tile)} />
            ))}
          </div>
          <div className="why-col-offset flex flex-col gap-5 lg:gap-[clamp(10px,1.8dvh,20px)]">
            <GhostTile position="top" />
            {col2.map((tile) => (
              <FeatureTile key={tile.id} tile={tile} delay={tileDelay(tile)} />
            ))}
            <GhostTile position="bottom" />
          </div>
          <div className="flex flex-col gap-5 lg:gap-[clamp(10px,1.8dvh,20px)]">
            <GhostTile position="top" />
            {col3.map((tile) => (
              <FeatureTile key={tile.id} tile={tile} delay={tileDelay(tile)} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
