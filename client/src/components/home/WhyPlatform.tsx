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

const ROUNDED_24_IDS = new Set(["all-in-one", "modular-architecture"]);

const FROM_BELOW_TILE_IDS = new Set(["user-friendly", "free-open-source"]);

function FeatureTile({ tile }: { tile: WhyPlatformTile }) {
  const Icon = TILE_ICONS[tile.icon];
  const isBlue = tile.tone === "blue";
  const radiusClass = ROUNDED_24_IDS.has(tile.id)
    ? "rounded-[24px]"
    : "rounded-[36px]";
  const yOffset = FROM_BELOW_TILE_IDS.has(tile.id)
    ? "var(--anim-100)"
    : "calc(var(--anim-100) * -1)";

  return (
    <Reveal
      x="0px"
      y={yOffset}
      duration={1350}
      delay={0}
      className="w-full max-w-[170px]"
    >
      <Card
        variant={isBlue ? "primary" : "default"}
        className={`flex aspect-square w-full max-w-[170px] flex-col items-center justify-center gap-3 p-4 text-center sm:p-5 lg:gap-4 lg:p-6 ${radiusClass} ${
          isBlue
            ? "border-primary shadow-[36px_50px_75px_rgba(69,96,64,0.22)]"
            : "border-black/5 text-primary shadow-[0_4px_50px_rgba(0,0,0,0.25)]"
        }`}
      >
        <Icon
          className={`h-7 w-7 shrink-0 stroke-[2] lg:h-[32px] lg:w-[32px] ${
            isBlue ? "text-white" : "text-primary"
          }`}
          aria-hidden="true"
        />
        <span
          className={`font-poppins text-[13px] font-medium leading-[1.5] ${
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
      className={`aspect-[180/211] w-full max-w-[180px] rounded-[36px] border border-primary/[0.06] opacity-55 ${
        position === "top"
          ? "bg-gradient-to-b from-transparent to-primary/[0.07]"
          : "bg-gradient-to-t from-transparent to-primary/[0.07]"
      }`}
    />
  );
}

export function WhyPlatform() {
  const tiles = WHY_PLATFORM_CONTENT.tiles;
  const col1 = tiles.filter((tile) => tile.column === 1);
  const col2 = tiles.filter((tile) => tile.column === 2);
  const col3 = tiles.filter((tile) => tile.column === 3);

  return (
    <section
      aria-labelledby="why-platform-heading"
      className="w-full bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(48px,4.36vw,65px)]"
    >
      <div className="mx-auto grid w-full max-w-[1460px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,705fr)_minmax(0,657fr)] lg:gap-[18px] lg:px-10">
        {/* Left copy */}
        <Reveal className="flex max-w-[705px] flex-col items-start">
          <div id="why-platform-heading" className="w-full">
            <SectionHeading
              eyebrow={WHY_PLATFORM_CONTENT.eyebrow}
              title={WHY_PLATFORM_CONTENT.title}
              className="!gap-[6px]"
              eyebrowClassName="!text-[16px] sm:!text-[20px] lg:!text-[clamp(22px,2.01vw,30px)] !leading-[1.21] !tracking-[1.56px]"
              titleClassName="lg:!text-[clamp(32px,3.22vw,48px)] !leading-[1.21]"
            />
          </div>
          <p className="mt-[5px] max-w-[513px] font-poppins text-[17px] font-light leading-[1.5] text-black sm:text-[18px] lg:text-[clamp(16px,1.34vw,20px)]">
            {WHY_PLATFORM_CONTENT.description}
          </p>
          <Link
            href={WHY_PLATFORM_CONTENT.cta.href}
            className="mt-5 inline-flex items-center gap-2 rounded-sm text-[14px] font-semibold leading-[1.43] text-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>{WHY_PLATFORM_CONTENT.cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Right tiles: 2-col stacked grid on small screens, staggered 3-col on sm+ */}
        <div className="grid grid-cols-2 justify-items-center gap-4 sm:hidden">
          {tiles.map((tile) => (
            <FeatureTile key={tile.id} tile={tile} />
          ))}
        </div>

        <div className="hidden sm:grid sm:w-full sm:max-w-[657px] sm:grid-cols-3 sm:items-start sm:justify-self-center sm:gap-5 lg:justify-self-end lg:gap-[clamp(20px,3.5vw,54px)]">
          <div className="flex flex-col items-center gap-5 lg:gap-[clamp(24px,3.5vw,52px)]">
            <GhostTile position="top" />
            {col1.map((tile) => (
              <FeatureTile key={tile.id} tile={tile} />
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center gap-5 lg:mt-[clamp(64px,9vw,134px)] lg:gap-[clamp(24px,3.5vw,52px)]">
            <GhostTile position="top" />
            {col2.map((tile) => (
              <FeatureTile key={tile.id} tile={tile} />
            ))}
            <GhostTile position="bottom" />
          </div>
          <div className="flex flex-col items-center gap-5 lg:gap-[clamp(24px,3.5vw,52px)]">
            <GhostTile position="top" />
            {col3.map((tile) => (
              <FeatureTile key={tile.id} tile={tile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
