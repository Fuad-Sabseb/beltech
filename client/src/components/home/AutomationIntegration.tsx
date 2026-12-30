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
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AUTOMATION_CONTENT, type AutomationPlatform } from "@/data/home";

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
    <div className="inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-white px-3.5 py-2.5 text-[18px] font-bold leading-[1.21] text-navy shadow-sm">
      <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

function AutomationDiagram() {
  return (
    <div
      role="img"
      aria-label="Business automation and ERP integration diagram"
      className="relative rounded-2xl border border-primary/10 bg-primary/[0.02] p-5 sm:p-8"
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
      <div className="hidden md:flex md:flex-col md:items-center md:gap-8">
        {/* Top row: E-commerce -> Banks */}
        <div className="flex w-full items-center justify-center gap-6">
          <DiagramNode icon={Store} label="E-commerce" />
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-px w-8 border-t-2 border-dashed border-primary/35" />
            <span className="h-2.5 w-2.5 rounded-full border-2 border-primary bg-white" />
            <span className="h-px w-8 border-t-2 border-dashed border-primary/35" />
          </div>
          <DiagramNode icon={Landmark} label="Banks" />
        </div>

        {/* Middle row: Payments -> Your ERP -> Hub -> Audit trail */}
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <DiagramNode icon={CreditCard} label="Payments" />
            <span className="h-px w-4 bg-primary/25" aria-hidden="true" />
          </div>

          <DiagramNode icon={Orbit} label="Your ERP" />

          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-px w-5 bg-primary/25" />
            <span className="h-2.5 w-2.5 rounded-full border-2 border-primary bg-white" />
            <span className="h-px w-5 bg-primary/25" />
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
            <Settings className="h-8 w-8" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-px w-5 bg-primary/25" />
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-px w-5 bg-primary/25" />
          </div>

          <DiagramNode icon={Signpost} label="Audit trail" />
        </div>

        {/* Connector from hub down to outputs + Biometrics */}
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <DiagramNode icon={Fingerprint} label="Biometrics" />
            <span
              className="h-px w-8 border-t-2 border-dashed border-primary/35"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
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
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(24px,4.5dvh,64px)]"
    >
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[clamp(24px,4dvh,48px)]">
        <Reveal>
          <AutomationDiagram />
        </Reveal>

        <Reveal className="flex flex-col items-start gap-5 lg:gap-[clamp(10px,1.8dvh,20px)]" delay={80}>
          <div id="automation-heading">
            <SectionHeading
              eyebrow={AUTOMATION_CONTENT.eyebrow}
              title={AUTOMATION_CONTENT.title}
              className="lg:gap-[clamp(6px,1.2dvh,15px)]"
              titleClassName="lg:text-[clamp(26px,4.2dvh,42px)]"
            />
          </div>

          <p className="text-[15px] leading-relaxed text-muted sm:text-[16px] lg:text-[clamp(14px,1.9dvh,16px)]">
            {AUTOMATION_CONTENT.description}
          </p>

          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] text-muted lg:text-[clamp(14px,1.9dvh,15px)]">
            {AUTOMATION_CONTENT.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <p className="text-[15px] leading-relaxed text-muted sm:text-[16px] lg:text-[clamp(14px,1.9dvh,16px)]">
            {AUTOMATION_CONTENT.platformsIntro}
          </p>

          <ul className="flex flex-wrap gap-2.5" aria-label="Automation platforms">
            {AUTOMATION_CONTENT.platforms.map((platform, index) => {
              const Icon = PLATFORM_ICONS[platform.icon];
              const isHighlighted = index === 0;
              return (
                <li
                  key={platform.id}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[14px] font-bold leading-[1.36] ${
                    isHighlighted
                      ? "border-primary bg-primary text-white"
                      : "border-black/15 bg-white text-navy"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{platform.label}</span>
                </li>
              );
            })}
          </ul>

          <Link
            href={AUTOMATION_CONTENT.cta.href}
            className="mt-1 inline-flex items-center gap-2 rounded-sm text-[14px] font-semibold text-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>{AUTOMATION_CONTENT.cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
