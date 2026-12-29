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
      className={`flex flex-col justify-between gap-5 rounded-2xl p-5 shadow-[0_14px_34px_-8px_rgba(16,31,56,0.16)] backdrop-blur-md ${
        isBlue ? "bg-primary/90 text-white" : "border-white/80 bg-white/95 text-navy"
      } ${className}`.trim()}
    >
      <span
        className={`flex h-12 w-12 items-center justify-center rounded-full rounded-bl-sm ${
          isBlue ? "bg-white text-primary" : "bg-primary text-white"
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <p
        className={`text-[24px] font-semibold leading-[1.33] font-open-sans ${
          isBlue ? "text-white" : "text-navy"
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
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-12">
        {/* Left copy */}
        <Reveal className="flex flex-col items-start gap-6">
          <div id="corporate-training-heading">
            <SectionHeading eyebrow={eyebrow} title={title} />
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-muted sm:text-[16px]">
            {description}
          </p>
          <Link
            href={cta.href}
            className="inline-flex items-center gap-2 rounded-sm text-[14px] font-semibold text-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>{cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Right visual: classroom photo + overlapping HTML/Tailwind cards */}
        <div className="relative lg:py-12 lg:pr-10">
          <Reveal className="overflow-hidden rounded-[15px] shadow-sm lg:w-[86%]">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="h-auto w-full object-cover"
            />
          </Reveal>

          {/* Mobile/tablet stacked cards */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
            {highlights.map((item, index) => (
              <Reveal key={item.id} delay={index * 80}>
                <HighlightCard item={item} />
              </Reveal>
            ))}
          </div>

          {/* Desktop overlapping cards matching Figma */}
          <div className="hidden lg:block">
            <div className="absolute right-20 top-0 z-10 w-[190px]">
              <Reveal delay={0}>
                <HighlightCard item={topCard} className="min-h-[168px]" />
              </Reveal>
            </div>
            <div className="absolute right-0 top-1/2 z-20 w-[190px] -translate-y-1/2">
              <Reveal delay={80}>
                <HighlightCard item={rightCard} className="min-h-[168px]" />
              </Reveal>
            </div>
            <div className="absolute bottom-0 right-20 z-10 w-[190px]">
              <Reveal delay={160}>
                <HighlightCard item={bottomCard} className="min-h-[168px]" />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
