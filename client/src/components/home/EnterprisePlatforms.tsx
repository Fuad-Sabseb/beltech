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
      className="relative w-full overflow-x-clip bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(140px,18.18vw,271px)]"
    >
      {/* Decorative background blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[340px] h-[466px] w-[min(1374px,95vw)] -translate-x-1/2 rounded-full bg-[#0088FF]/[0.08] blur-[140px]"
      />

      <div className="relative mx-auto w-full max-w-[1427px] px-5 sm:px-8 lg:px-10">
        <Reveal id="enterprise-platforms-heading">
          <SectionHeading
            eyebrow={ENTERPRISE_PLATFORMS_CONTENT.eyebrow}
            title={ENTERPRISE_PLATFORMS_CONTENT.title}
            subtitle={ENTERPRISE_PLATFORMS_CONTENT.subtitle}
            className="!gap-[15px]"
            eyebrowClassName="!text-[16px] sm:!text-[20px] lg:!text-[clamp(22px,2.01vw,30px)] !font-bold !leading-[1.21] !tracking-[1.56px]"
            titleClassName="font-open-sans !text-[#0F172A] lg:!text-[clamp(30px,3.02vw,45px)] !font-bold !leading-[1.15] !tracking-[-0.9px]"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:mt-[clamp(48px,6.5vw,97px)] lg:grid-cols-[minmax(0,713fr)_minmax(0,616fr)] lg:items-stretch lg:gap-[18px]">
          {/* Left card: Core ERP & Finance */}
          <Reveal className="h-full">
            <Card
              variant="primary"
              className="flex h-full flex-col justify-between gap-8 rounded-[15px] border-primary/20 p-6 text-white sm:p-8 lg:min-h-[536px] lg:p-[32px]"
            >
              <div className="flex flex-col gap-3">
                <Image
                  src="/images/erpnext-logo.png"
                  alt={coreErp.brandLabel}
                  width={136}
                  height={49}
                  className="h-10 w-auto self-start object-contain brightness-0 invert lg:h-[49px]"
                />
                <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.3px] text-white">
                  {coreErp.title}
                </h3>
                <p className="max-w-[290px] text-[14px] leading-[1.5] text-white">
                  {coreErp.description}
                </p>
              </div>

              {/* Flex/grid preview area (no overlap) */}
              <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                <div className="w-full rounded-t-[16px] border border-[#E5E7EB] bg-white p-4 text-[#111827] shadow-[0_-4px_24px_rgba(15,23,42,0.05)] sm:p-5">
                  <div className="mb-3 flex flex-wrap items-center gap-2.5 border-b border-[#F3F4F6] pb-3">
                    <span className="text-[13px] font-normal text-[#111827]">
                      {coreErp.previewTitle}
                    </span>
                    <span className="rounded-full border border-[#DBEAFE] bg-[#EDF3FF] px-2.5 py-0.5 text-[11px] font-medium text-[#3B82F6]">
                      {coreErp.previewBadge}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-1">
                    {coreErp.previewModules.map((mod, idx) => {
                      const Icon = MODULE_ICONS[idx] ?? FileText;
                      return (
                        <li
                          key={mod.label}
                          className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] font-medium ${
                            mod.active
                              ? "bg-[#F1F5FF] text-[#111827]"
                              : "text-[#4B5563]"
                          }`}
                        >
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              mod.active ? "text-[#3B82F6]" : "text-[#9CA3AF]"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{mod.label}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="w-full overflow-hidden rounded-[12px]">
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
          <div className="flex flex-col gap-[19px]">
            {/* Top right: ODOO Experts */}
            <Reveal delay={80}>
              <Card className="grid grid-cols-1 items-center gap-6 rounded-[24px] border-primary/15 bg-gradient-to-br from-[#eef3f8] to-[#dce7f4] p-6 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,0.85fr)] sm:p-8 lg:min-h-[257px] lg:gap-8 lg:p-[32px]">
                <div className="flex flex-col justify-center gap-3">
                  <Image
                    src="/images/odoo-logo.png"
                    alt={odooExperts.brandLabel}
                    width={108}
                    height={36}
                    className="h-9 w-auto self-start object-contain"
                  />
                  <h3 className="text-[18px] font-semibold text-navy">
                    {odooExperts.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-text">
                    {odooExperts.description}
                  </p>
                </div>
                <div className="overflow-hidden rounded-[14px]">
                  <Image
                    src="/images/odoo-device.webp"
                    alt="Odoo on mobile and desktop"
                    width={1200}
                    height={896}
                    className="h-auto w-full object-cover object-center"
                  />
                </div>
              </Card>
            </Reveal>

            {/* Bottom right: Custom Software */}
            <Reveal delay={160}>
              <Card className="grid grid-cols-1 items-center gap-6 rounded-[24px] border-primary/15 bg-gradient-to-br from-white to-[#eef5fb] p-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] sm:p-8 lg:min-h-[264px] lg:gap-8 lg:p-[32px]">
                <div className="flex flex-col items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center text-primary">
                    <Code2 className="h-8 w-8 stroke-[2]" aria-hidden="true" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-primary">
                    {customSoftware.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-muted">
                    {customSoftware.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-3">
                  {customSoftware.features.map((feature) => {
                    const Icon = FEATURE_ICONS[feature.icon];
                    return (
                      <li
                        key={feature.id}
                        className="flex items-center gap-3 rounded-[14px] border border-[#E5E7EB] bg-white px-4 py-2.5 shadow-[0_4px_16px_rgba(15,23,42,0.04)]"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-primary text-white">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-medium leading-[1.4] text-[#111827]">
                            {feature.title}
                          </p>
                          <p className="text-[11px] leading-[1.4] text-[#6B7280]">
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
      </div>
    </section>
  );
}
