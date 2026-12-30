import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Folder, Sparkles, Zap } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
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
      className={`flex flex-col justify-between gap-4 rounded-2xl p-5 shadow-[0_14px_34px_-8px_rgba(16,31,56,0.16)] backdrop-blur-md ${
        isBlue ? "border-primary/30 bg-primary/75 text-white" : "border-white/50 bg-white/70 text-navy"
      } ${className}`.trim()}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-full rounded-bl-sm ${
          isBlue ? "bg-white text-primary" : "bg-primary text-white"
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <p
        className={`text-[18px] font-semibold leading-[1.3] font-open-sans sm:text-[19px] ${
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
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(22px,4dvh,64px)]"
    >
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[clamp(24px,4dvh,48px)]">
        {/* Left copy */}
        <Reveal className="flex flex-col items-start gap-6 lg:gap-[clamp(14px,2.2dvh,24px)]">
          <div id="corporate-training-heading">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              className="lg:gap-[clamp(8px,1.3dvh,15px)]"
              titleClassName="lg:text-[clamp(28px,4.2dvh,42px)]"
            />
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-muted sm:text-[16px] lg:text-[clamp(14px,1.9dvh,16px)]">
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

        {/* Right visual: classroom photo + staggered overlapping cards matching home-training.png */}
        <div className="relative lg:py-[clamp(20px,4dvh,56px)] lg:pr-12">
          <Reveal className="overflow-hidden rounded-[15px] shadow-sm lg:w-[85%]">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="h-auto w-full object-cover lg:max-h-[clamp(260px,44dvh,440px)]"
            />
          </Reveal>

          {/* Mobile/tablet evenly stacked cards */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:hidden">
            {highlights.map((item, index) => (
              <Reveal key={item.id} delay={index * 80} className="h-full">
                <HighlightCard item={item} className="h-full min-h-[132px]" />
              </Reveal>
            ))}
          </div>

          {/* Desktop: staggered C-shape overlapping cards matching home-training.png */}
          <div className="hidden lg:block">
            <Reveal delay={80} className="absolute right-[132px] top-0 z-10 w-[196px]">
              <HighlightCard item={topCard} className="min-h-[clamp(112px,18dvh,168px)]" />
            </Reveal>
            <Reveal delay={160} className="absolute right-0 top-1/2 z-20 w-[196px] -translate-y-1/2">
              <HighlightCard item={rightCard} className="min-h-[clamp(112px,18dvh,168px)]" />
            </Reveal>
            <Reveal delay={240} className="absolute bottom-0 right-[132px] z-10 w-[196px]">
              <HighlightCard item={bottomCard} className="min-h-[clamp(112px,18dvh,168px)]" />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
