import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  INDUSTRIES_HERO_CONTENT,
  type IndustriesHeroDeckCard,
} from "@/data/industries";

function BarcodeSvg() {
  return (
    <svg
      viewBox="0 0 72 56"
      className="h-[52px] w-[68px] text-black"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="4" height="56" />
      <rect x="7" y="0" width="2" height="56" />
      <rect x="12" y="0" width="6" height="56" />
      <rect x="21" y="0" width="2" height="56" />
      <rect x="26" y="0" width="4" height="56" />
      <rect x="33" y="0" width="7" height="56" />
      <rect x="43" y="0" width="2" height="56" />
      <rect x="48" y="0" width="5" height="56" />
      <rect x="56" y="0" width="3" height="56" />
      <rect x="62" y="0" width="2" height="56" />
      <rect x="67" y="0" width="5" height="56" />
    </svg>
  );
}

function HealthShieldSvg() {
  return (
    <svg
      viewBox="0 0 58 60"
      className="h-[56px] w-[54px] text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.18)]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M29 2L6 11v17c0 14.5 9.8 27.6 23 31 13.2-3.4 23-16.5 23-31V11L29 2zm11 32h-7v7h-8v-7h-7v-8h7v-7h8v7h7v8z" />
    </svg>
  );
}

function StopwatchSvg() {
  return (
    <svg
      viewBox="0 0 48 54"
      className="h-[46px] w-[42px] text-[#081C2B]"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 3h12" />
      <path d="M24 3v7" />
      <path d="M39 15l3-3" />
      <circle cx="24" cy="31" r="19" />
      <path d="M24 21v10l6 4" />
    </svg>
  );
}

function DeckCardBody({ card }: { card: IndustriesHeroDeckCard }) {
  switch (card.id) {
    case "retail":
      return (
        <div className="flex flex-1 items-center justify-center">
          <BarcodeSvg />
        </div>
      );
    case "manufacturing":
      return (
        <div className="flex flex-1 flex-col justify-center gap-2">
          <div className="h-[22px] w-[108px] rounded-[7px] bg-white/85" />
          <div className="h-[20px] w-[82px] rounded-[7px] bg-white/70" />
          <div className="h-[18px] w-[56px] rounded-[7px] bg-white/55" />
        </div>
      );
    case "healthcare":
      return (
        <div className="flex flex-1 items-center justify-center">
          <HealthShieldSvg />
        </div>
      );
    case "education":
      return (
        <div className="flex flex-1 items-center justify-center">
          <span className="flex h-[74px] w-[74px] items-center justify-center rounded-full bg-white shadow-sm">
            <Check className="h-7 w-7 stroke-[2.5] text-primary" aria-hidden="true" />
          </span>
        </div>
      );
    case "import-export":
      return (
        <div className="flex flex-1 flex-col items-center justify-center gap-2">
          <div className="flex gap-2">
            <span className="rounded-[9px] bg-[#E3F1FA] px-3 py-1.5 font-poppins text-[12px] font-semibold text-[#005F92]">
              ETB
            </span>
            <span className="rounded-[9px] bg-[#E3F1FA] px-3 py-1.5 font-poppins text-[12px] font-semibold text-[#005F92]">
              USD
            </span>
          </div>
          <div className="flex gap-2">
            <span className="rounded-[9px] bg-[#E3F1FA] px-3 py-1.5 font-poppins text-[12px] font-semibold text-[#005F92]">
              EUR
            </span>
            <span className="rounded-[9px] bg-[#E3F1FA] px-3 py-1.5 font-poppins text-[12px] font-semibold text-[#005F92]">
              + Duty
            </span>
          </div>
        </div>
      );
    case "professional":
      return (
        <div className="flex flex-1 items-center justify-center">
          <span className="flex h-[82px] w-[82px] items-center justify-center rounded-full bg-white shadow-sm">
            <StopwatchSvg />
          </span>
        </div>
      );
    default:
      return null;
  }
}

const CARD_TONE_CLASSES: Record<IndustriesHeroDeckCard["tone"], string> = {
  white: "bg-white text-[#081C2B]",
  "gradient-blue":
    "bg-gradient-to-b from-[#005F92]/80 to-[#0078B7] text-white",
  "glass-blue":
    "bg-[#0078B7]/65 text-white backdrop-blur-[6px]",
  "ice-blue": "bg-[#E3F1FA] text-[#081C2B]",
  "solid-blue": "bg-[#0078B7] text-white",
};

const CARD_DESKTOP_OFFSETS = [
  "lg:-rotate-6 lg:translate-y-2 lg:z-10",
  "lg:-rotate-3 lg:-translate-y-1 lg:z-20",
  "lg:-rotate-1 lg:translate-y-1 lg:z-30",
  "lg:rotate-1 lg:-translate-y-2 lg:z-40",
  "lg:rotate-3 lg:translate-y-0 lg:z-30",
  "lg:rotate-6 lg:translate-y-2 lg:z-20",
];

export function IndustriesHero() {
  const {
    titleAccent,
    titleRest,
    subtitleLine1,
    subtitleLine2,
    primaryCta,
    secondaryCta,
    deckCards,
  } = INDUSTRIES_HERO_CONTENT;

  return (
    <section
      aria-labelledby="industries-hero-heading"
      className="w-full overflow-x-clip bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-[56px] lg:pb-[104px]"
    >
      <div className="mx-auto flex w-full max-w-[1472px] flex-col items-center px-5 text-center sm:px-8 lg:px-10">
        <h1
          id="industries-hero-heading"
          className="max-w-[980px] font-poppins text-[32px] font-medium leading-[1.1] tracking-[-1px] sm:text-[46px] sm:tracking-[-1.4px] lg:text-[clamp(48px,4.29vw,64px)] lg:tracking-[-1.92px]"
        >
          <span className="block text-primary">{titleAccent}</span>
          <span className="block text-[#081C2B]">{titleRest}</span>
        </h1>

        {/* 6 coded deck cards */}
        <div
          aria-label="Featured industry capabilities"
          className="mt-10 grid w-full max-w-[1160px] grid-cols-2 gap-4 sm:mt-12 sm:grid-cols-3 lg:mt-[56px] lg:flex lg:items-center lg:justify-center lg:gap-0 lg:-space-x-6 xl:-space-x-5"
        >
          {deckCards.map((card, index) => (
            <div
              key={card.id}
              className={`flex min-h-[200px] flex-col justify-between rounded-[30px] p-5 text-left shadow-[0_30px_40px_rgba(11,42,63,0.22)] transition-transform duration-300 lg:h-[222px] lg:w-[192px] lg:shrink-0 lg:p-6 ${
                CARD_TONE_CLASSES[card.tone]
              } ${CARD_DESKTOP_OFFSETS[index] ?? ""}`}
            >
              <p
                className={`font-poppins text-[15px] font-semibold leading-[1.5] ${
                  card.tone === "glass-blue"
                    ? "drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]"
                    : ""
                }`}
              >
                {card.title}
              </p>

              <DeckCardBody card={card} />

              <p
                className={`font-poppins text-[13px] leading-[1.5] ${
                  card.tone === "glass-blue"
                    ? "font-extrabold drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]"
                    : "font-normal"
                }`}
              >
                {card.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Subtitle */}
        <p className="mt-10 max-w-[680px] font-poppins text-[15px] leading-[1.7] text-[#4B5D6B] sm:mt-12 sm:text-[16px] lg:mt-[52px]">
          <span className="block sm:inline">{subtitleLine1} </span>
          <span className="block sm:inline">{subtitleLine2}</span>
        </p>

        {/* CTA Buttons */}
        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button
            href={primaryCta.href}
            className="h-[52px] w-full rounded-full px-7 font-poppins text-[16px] font-medium sm:w-auto"
          >
            {primaryCta.label}
          </Button>
          <Button
            href={secondaryCta.href}
            variant="secondary"
            className="h-[52px] w-full rounded-full border-0 bg-[#F1F4F6] px-6 font-poppins text-[16px] font-medium text-[#081C2B] hover:bg-[#E2E8F0] sm:w-auto"
          >
            {secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
