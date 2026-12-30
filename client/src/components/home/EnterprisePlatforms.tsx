import Image from "next/image";
import {
  Code2,
  FileText,
  Layers,
  Link2,
  Monitor,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ENTERPRISE_PLATFORMS_CONTENT,
  type PlatformFeatureItem,
} from "@/data/home";

const FEATURE_ICONS: Record<PlatformFeatureItem["icon"], typeof Layers> = {
  layers: Layers,
  monitor: Monitor,
  link: Link2,
};

const MODULE_ICONS = [FileText, Package, ShoppingCart, Users];

export function EnterprisePlatforms() {
  const { coreErp, odooExperts, customSoftware } = ENTERPRISE_PLATFORMS_CONTENT;

  return (
    <section
      aria-labelledby="enterprise-platforms-heading"
      className="w-full bg-primary/[0.03] py-16 sm:py-20 lg:py-[clamp(20px,3.4dvh,56px)]"
    >
      <Container>
        <Reveal id="enterprise-platforms-heading">
          <SectionHeading
            eyebrow={ENTERPRISE_PLATFORMS_CONTENT.eyebrow}
            title={ENTERPRISE_PLATFORMS_CONTENT.title}
            subtitle={ENTERPRISE_PLATFORMS_CONTENT.subtitle}
            className="lg:gap-[clamp(6px,1.1dvh,14px)]"
            titleClassName="font-open-sans leading-[1.156] lg:text-[clamp(26px,4dvh,42px)]"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-[clamp(14px,2.5dvh,40px)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-[clamp(14px,2.2dvh,28px)]">
          {/* Left card: Core ERP & Finance with overlapping preview cards */}
          <Reveal className="h-full">
            <Card className="relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] border-primary/20 bg-gradient-to-br from-[#2b78b5] via-primary to-[#2f7ab4] p-6 text-white sm:p-8 lg:p-[clamp(16px,2.8dvh,36px)]">
            <div className="relative z-10 flex flex-col gap-3 lg:gap-[clamp(6px,1dvh,12px)]">
              <Image
                src="/images/erpnext-logo.png"
                alt={coreErp.brandLabel}
                width={132}
                height={32}
                className="h-8 w-auto self-start object-contain brightness-0 invert lg:h-[clamp(22px,3.2dvh,32px)]"
              />
              <h3 className="text-[18px] font-semibold text-white lg:text-[clamp(16px,2.2dvh,18px)]">
                {coreErp.title}
              </h3>
              <p className="max-w-[300px] text-[14px] leading-relaxed text-white">
                {coreErp.description}
              </p>
            </div>

            {/* Overlapping responsive preview cards */}
            <div className="relative mt-10 flex flex-col gap-4 sm:mt-12 sm:min-h-[250px] sm:block lg:mt-[clamp(12px,2.2dvh,36px)] lg:min-h-[clamp(165px,24dvh,250px)]">
              <div className="relative z-10 w-full rounded-2xl border border-black/5 bg-white p-4 text-black shadow-lg sm:w-[78%] sm:p-5 lg:p-[clamp(10px,1.8dvh,20px)]">
                <div className="mb-3 flex flex-wrap items-center gap-2 lg:mb-[clamp(6px,1dvh,12px)]">
                  <span className="text-[13px] font-semibold text-navy">
                    {coreErp.previewTitle}
                  </span>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary-dark">
                    {coreErp.previewBadge}
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5 lg:gap-1">
                  {coreErp.previewModules.map((mod, idx) => {
                    const Icon = MODULE_ICONS[idx] ?? FileText;
                    return (
                      <li
                        key={mod.label}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium lg:py-[clamp(4px,0.7dvh,8px)] ${
                          mod.active
                            ? "bg-primary/10 text-navy"
                            : "text-muted"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            mod.active ? "text-primary" : "text-muted/70"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{mod.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Overlapping secondary card */}
              <div className="relative z-20 w-full sm:absolute sm:-bottom-4 sm:-right-4 sm:w-[60%]">
                <Image
                  src="/images/erpnext-preview.svg"
                  alt="ERPNext workspace preview"
                  width={344}
                  height={239}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            </Card>
          </Reveal>

          {/* Right stacked cards */}
          <div className="flex flex-col gap-6 lg:gap-[clamp(12px,2dvh,28px)]">
            {/* Top right: ODOO Experts */}
            <Reveal delay={80}>
              <Card className="grid grid-cols-1 overflow-hidden rounded-[20px] border-primary/15 bg-gradient-to-br from-[#eef3f8] to-[#dce7f4] p-0 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]">
              <div className="flex flex-col justify-center gap-3 p-6 sm:p-8 lg:gap-[clamp(6px,1dvh,12px)] lg:p-[clamp(14px,2.2dvh,28px)]">
                <Image
                  src="/images/odoo-logo.png"
                  alt={odooExperts.brandLabel}
                  width={108}
                  height={36}
                  className="h-9 w-auto self-start object-contain lg:h-[clamp(24px,3.6dvh,36px)]"
                />
                <h3 className="text-[18px] font-semibold text-navy lg:text-[clamp(16px,2.2dvh,18px)]">
                  {odooExperts.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-text">
                  {odooExperts.description}
                </p>
              </div>
              <div className="relative min-h-[200px] overflow-hidden sm:min-h-[240px] lg:min-h-[clamp(140px,20dvh,220px)]">
                <Image
                  src="/images/odoo-device.webp"
                  alt="Odoo on mobile and desktop"
                  width={1200}
                  height={896}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              </Card>
            </Reveal>

            {/* Bottom right: Custom Software */}
            <Reveal delay={160}>
              <Card className="grid grid-cols-1 items-center gap-6 rounded-[20px] border-primary/15 bg-gradient-to-br from-white to-[#eef5fb] p-6 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] sm:p-8 lg:gap-[clamp(12px,2dvh,24px)] lg:p-[clamp(14px,2.2dvh,28px)]">
              <div className="flex flex-col items-start gap-3 lg:gap-[clamp(6px,1dvh,12px)]">
                <div className="flex h-10 w-10 items-center justify-center text-primary">
                  <Code2 className="h-8 w-8 stroke-[2]" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-semibold text-primary lg:text-[clamp(16px,2.2dvh,18px)]">
                  {customSoftware.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-muted">
                  {customSoftware.description}
                </p>
              </div>

              <ul className="flex flex-col gap-3 lg:gap-[clamp(6px,1dvh,12px)]">
                {customSoftware.features.map((feature) => {
                  const Icon = FEATURE_ICONS[feature.icon];
                  return (
                    <li
                      key={feature.id}
                      className="flex items-center gap-3 rounded-xl border border-black/5 bg-white px-4 py-3 shadow-sm lg:px-3.5 lg:py-[clamp(6px,1dvh,12px)]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold leading-snug text-navy">
                          {feature.title}
                        </p>
                        <p className="text-[14px] leading-snug text-muted">
                          {feature.subtitle}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
