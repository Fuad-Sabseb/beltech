import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Bot,
  Building2,
  CreditCard,
  Fingerprint,
  Landmark,
  Orbit,
  Receipt,
  Rocket,
  Settings,
  Signpost,
  Store,
  Workflow,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AUTOMATION_CONTENT, type AutomationPlatform } from "@/data/home";

const showTestimonials = process.env.NEXT_PUBLIC_SHOW_TESTIMONIALS === "true";

const PLATFORM_ICONS: Record<AutomationPlatform["icon"], typeof Bot> = {
  bot: Bot,
  workflow: Workflow,
  zap: Zap,
  building: Building2,
  rocket: Rocket,
  receipt: Receipt,
};

function DiagramNode({
  icon: Icon,
  label,
}: {
  icon: typeof Store;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-[14px] border border-[#D5E1FD] bg-white px-3 py-2 text-[14px] font-bold leading-[1.21] text-[#14213D] shadow-sm xl:px-4 xl:py-2.5 xl:text-[18px]">
      <Icon className="h-4 w-4 shrink-0 text-primary xl:h-5 xl:w-5" aria-hidden="true" />
      <span className="whitespace-nowrap">{label}</span>
    </div>
  );
}

function AutomationDiagram() {
  return (
    <div
      role="img"
      aria-label="Business automation and ERP integration diagram"
      className="relative flex w-full flex-col justify-between rounded-[24px] border border-[#D5E1FD]/60 bg-primary/[0.02] p-5 sm:p-8 lg:aspect-[696/517] lg:p-7 xl:p-10"
    >
      {/* Mobile / small tablet stacked flow */}
      <div className="flex flex-col items-center gap-4 md:hidden">
        <div className="flex flex-wrap justify-center gap-2.5">
          <DiagramNode icon={CreditCard} label="Payments" />
          <DiagramNode icon={Store} label="E-commerce" />
          <DiagramNode icon={Landmark} label="Banks" />
          <DiagramNode icon={Fingerprint} label="Biometrics" />
        </div>

        <div className="h-5 w-px border-l-2 border-dashed border-primary/35" />

        <div className="flex items-center gap-3">
          <DiagramNode icon={Orbit} label="Your ERP" />
          <span className="h-px w-5 bg-primary/35" aria-hidden="true" />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-md">
            <Settings className="h-7 w-7" aria-hidden="true" />
          </div>
          <span className="h-px w-5 bg-primary/35" aria-hidden="true" />
          <DiagramNode icon={Signpost} label="Audit trail" />
        </div>

        <div className="h-5 w-px border-l-2 border-dashed border-primary/35" />

        <div className="flex flex-wrap justify-center gap-2.5">
          <DiagramNode icon={BadgeCheck} label="Approvals" />
          <DiagramNode icon={Workflow} label="Workflow" />
          <DiagramNode icon={Bell} label="Notifications" />
        </div>
      </div>

      {/* Desktop 2D diagram matching Figma */}
      <div className="hidden md:my-auto md:flex md:flex-col md:items-center md:justify-between md:gap-10 lg:h-full lg:gap-6">
        {/* Top row: E-commerce -> Banks */}
        <div className="flex w-full items-center justify-center gap-4 xl:gap-6">
          <DiagramNode icon={Store} label="E-commerce" />
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-px w-6 border-t-2 border-dashed border-[#D5E1FD] xl:w-10" />
            <span className="h-2.5 w-2.5 rounded-full border-2 border-primary bg-white" />
            <span className="h-px w-6 border-t-2 border-dashed border-[#D5E1FD] xl:w-10" />
          </div>
          <DiagramNode icon={Landmark} label="Banks" />
        </div>

        {/* Middle row: Payments -> Your ERP -> Hub -> Audit trail */}
        <div className="flex w-full items-center justify-between gap-1.5 xl:gap-2">
          <div className="flex items-center gap-1.5 xl:gap-2">
            <DiagramNode icon={CreditCard} label="Payments" />
            <span className="h-px w-3 bg-[#3B6BFF]/35 xl:w-4" aria-hidden="true" />
          </div>

          <DiagramNode icon={Orbit} label="Your ERP" />

          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-px w-3 bg-[#3B6BFF]/35 xl:w-5" />
            <span className="h-2.5 w-2.5 rounded-full border-2 border-primary bg-white" />
            <span className="h-px w-3 bg-[#3B6BFF]/35 xl:w-5" />
          </div>

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-lg xl:h-16 xl:w-16">
            <Settings className="h-7 w-7 xl:h-8 xl:w-8" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-px w-3 bg-[#3B6BFF]/35 xl:w-5" />
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-px w-3 bg-[#3B6BFF]/35 xl:w-5" />
          </div>

          <DiagramNode icon={Signpost} label="Audit trail" />
        </div>

        {/* Connector from hub down to outputs + Biometrics */}
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <DiagramNode icon={Fingerprint} label="Biometrics" />
            <span
              className="h-px w-5 border-t-2 border-dashed border-[#D5E1FD] xl:w-8"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 xl:gap-3">
            <DiagramNode icon={BadgeCheck} label="Approvals" />
            <DiagramNode icon={Workflow} label="Workflow" />
            <DiagramNode icon={Bell} label="Notifications" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AutomationIntegration() {
  return (
    <section
      aria-labelledby="automation-heading"
      className={`w-full bg-white pt-0 pb-16 sm:pb-20 ${
        showTestimonials
          ? "lg:pb-[clamp(96px,13.82vw,206px)]"
          : "lg:pb-[clamp(96px,13.01vw,194px)]"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1460px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,696fr)_minmax(0,587fr)] lg:gap-[clamp(32px,6.51vw,97px)] lg:px-10">
        <Reveal className="lg:mt-[9px]">
          <AutomationDiagram />
        </Reveal>

        <Reveal className="flex max-w-[587px] flex-col items-start gap-4" delay={80}>
          <div id="automation-heading" className="w-full">
            <SectionHeading
              eyebrow={AUTOMATION_CONTENT.eyebrow}
              title={AUTOMATION_CONTENT.title}
              className="!gap-[15px]"
              eyebrowClassName="!text-[16px] sm:!text-[20px] lg:!text-[clamp(22px,2.01vw,30px)] !font-semibold !leading-[1.21] !tracking-[1.56px] !normal-case"
              titleClassName="font-open-sans !text-black lg:!text-[clamp(30px,3.02vw,45px)] !font-bold !leading-[1.07]"
            />
          </div>

          <p className="max-w-[474px] font-roboto text-[16px] leading-[1.65] text-[#49536B] lg:text-[17px]">
            {AUTOMATION_CONTENT.description}
          </p>

          <ul className="flex list-disc flex-col gap-1.5 pl-5 font-roboto text-[16px] leading-[1.65] text-[#49536B] lg:text-[17px]">
            {AUTOMATION_CONTENT.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <p className="max-w-[464px] text-[15px] leading-[1.7] text-[#4D5869] sm:text-[16px]">
            {AUTOMATION_CONTENT.platformsIntro}
          </p>

          <ul className="flex flex-wrap gap-2" aria-label="Automation platforms">
            {AUTOMATION_CONTENT.platforms.map((platform, index) => {
              const Icon = PLATFORM_ICONS[platform.icon];
              const isHighlighted = index === 0;
              return (
                <li
                  key={platform.id}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-[14px] py-[7px] text-[14px] font-bold leading-[1.36] ${
                    isHighlighted
                      ? "border-[#3376B2] bg-[#3376B2] text-white"
                      : "border-[#D2DFED] bg-white text-[#05070A]"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  <span>{platform.label}</span>
                </li>
              );
            })}
          </ul>

          <Link
            href={AUTOMATION_CONTENT.cta.href}
            className="mt-1 inline-flex items-center gap-2 rounded-sm font-open-sans text-[16px] font-semibold leading-[1.33] text-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>{AUTOMATION_CONTENT.cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
