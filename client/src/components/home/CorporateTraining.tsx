import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Folder, Sparkles, Zap } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CORPORATE_TRAINING_CONTENT,
  type TrainingHighlight,
} from "@/data/home";

const HIGHLIGHT_ICONS: Record<TrainingHighlight["icon"], typeof Zap> = {
  "leaf-bolt": Sparkles,
  zap: Zap,
  folder: Folder,
};

function HighlightCard({
  item,
  className = "",
}: {
  item: TrainingHighlight;
  className?: string;
}) {
  const Icon = HIGHLIGHT_ICONS[item.icon];
  const isBlue = item.tone === "blue";

  return (
    <Card
      variant={isBlue ? "primary" : "default"}
      className={`flex flex-col justify-between gap-8 rounded-[24px] p-6 backdrop-blur-xl lg:p-[32px] ${
        isBlue
          ? "border-primary/30 text-white shadow-[16px_23px_120px_rgba(0,50,109,0.2)]"
          : "border-white/60 bg-white/90 text-[#0D1C2A] shadow-[16px_23px_120px_rgba(0,50,109,0.2)]"
      } ${className}`.trim()}
    >
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-full rounded-bl-none lg:h-[96px] lg:w-[96px] ${
          isBlue
            ? "bg-white text-[#0052B4] shadow-[0_19px_56px_rgba(0,44,96,0.16)]"
            : "bg-primary text-white shadow-[0_19px_56px_rgba(0,82,180,0.16)]"
        }`}
      >
        <Icon className="h-6 w-6 lg:h-10 lg:w-10" aria-hidden="true" />
      </span>
      <p
        className={`font-open-sans text-[19px] font-semibold leading-[1.33] sm:text-[20px] lg:text-[clamp(18px,1.61vw,24px)] ${
          isBlue ? "text-white" : "text-[#0D1C2A]"
        }`}
      >
        {item.label}
      </p>
    </Card>
  );
}

export function CorporateTraining() {
  const { eyebrow, title, description, cta, image, highlights } =
    CORPORATE_TRAINING_CONTENT;
  const [topCard, rightCard, bottomCard] = highlights;

  return (
    <section
      aria-labelledby="corporate-training-heading"
      className="relative w-full overflow-x-clip bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(64px,6.64vw,99px)]"
    >
      <div className="mx-auto grid w-full max-w-[1470px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,420fr)_minmax(0,909fr)] lg:gap-[clamp(24px,4.09vw,61px)] lg:px-10">
        {/* Left copy */}
        <Reveal className="flex max-w-[420px] flex-col items-start">
          <div id="corporate-training-heading" className="w-full">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              className="!gap-[10px]"
              eyebrowClassName="!text-[16px] sm:!text-[20px] lg:!text-[clamp(22px,2.01vw,30px)] !font-bold !leading-[1.21] !tracking-[1.56px]"
              titleClassName="font-open-sans lg:!text-[clamp(28px,2.68vw,40px)] !font-bold !leading-[1.21]"
            />
          </div>
          <p className="mt-[25px] max-w-[403px] text-[16px] leading-[1.56] text-[#475569] lg:text-[clamp(15px,1.21vw,18px)]">
            {description}
          </p>
          <Link
            href={cta.href}
            className="mt-[20px] inline-flex items-center gap-2 rounded-sm text-[14px] font-semibold leading-[1.43] text-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>{cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Right visual: classroom photo + C-shape cards in normal CSS Grid */}
        <div className="relative">
          {/* Mobile/tablet stacked layout */}
          <div className="flex flex-col gap-4 lg:hidden">
            <Reveal className="overflow-hidden rounded-[15px] shadow-sm">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="h-auto w-full object-cover"
              />
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <Reveal
                  key={item.id}
                  x="0px"
                  y="var(--anim-180)"
                  duration={1350}
                  delay={0}
                  className="h-full"
                >
                  <HighlightCard item={item} className="h-full min-h-[140px]" />
                </Reveal>
              ))}
            </div>
          </div>

          {/* Desktop C-shape grid (no absolute positioning) */}
          <div className="hidden lg:grid lg:grid-cols-[minmax(0,367fr)_minmax(0,271fr)_minmax(0,271fr)] lg:grid-rows-[auto_auto_auto] lg:items-center">
            <Reveal className="col-start-1 col-end-4 row-start-1 row-end-4 z-0 w-[77.23%] max-w-[702px] justify-self-start overflow-hidden rounded-[15px] shadow-sm">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="aspect-[702/517] h-auto w-full object-cover"
              />
            </Reveal>

            <Reveal
              x="0px"
              y="var(--anim-180)"
              duration={1350}
              delay={0}
              className="col-start-2 col-end-3 row-start-1 row-end-2 z-10 w-full"
            >
              <HighlightCard
                item={topCard}
                className="min-h-[256px]"
              />
            </Reveal>

            <Reveal
              x="0px"
              y="var(--anim-180)"
              duration={1350}
              delay={0}
              className="col-start-3 col-end-4 row-start-2 row-end-3 z-20 w-full"
            >
              <HighlightCard
                item={rightCard}
                className="min-h-[256px]"
              />
            </Reveal>

            <Reveal
              x="0px"
              y="var(--anim-180)"
              duration={1350}
              delay={0}
              className="col-start-2 col-end-3 row-start-3 row-end-4 z-10 w-full"
            >
              <HighlightCard
                item={bottomCard}
                className="min-h-[287px]"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
