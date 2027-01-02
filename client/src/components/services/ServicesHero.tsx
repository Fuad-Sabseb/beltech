import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  SERVICES_HERO_CONTENT,
  type ServicesHeroRowIcon,
} from "@/data/services";

function HeroRowIcon({ icon }: { icon: ServicesHeroRowIcon }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-4 w-4 text-[#0B2233]",
    fill: "currentColor",
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "erpnext":
      return (
        <svg {...common}>
          <path d="M5 3l14 7.5-6.2 2.1L10.7 19 5 3z" />
        </svg>
      );
    case "hr":
      return (
        <svg {...common}>
          <path d="M9 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-3.3 0-6 1.8-6 4v1h12v-1c0-2.2-2.7-4-6-4zm8-2a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-.7 0-1.4.1-2 .3 1.2.8 2 2 2 3.7v1h4v-1c0-2-2.2-4-4-4z" />
        </svg>
      );
    case "automation":
      return (
        <svg {...common}>
          <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
        </svg>
      );
    case "training":
      return (
        <svg {...common}>
          <path d="M12 3L1 9l11 6 9-4.9V17h2V9L12 3zm-7 9.2V16c0 2.2 3.1 4 7 4s7-1.8 7-4v-3.8l-7 3.8-7-3.8z" />
        </svg>
      );
  }
}

export function ServicesHero() {
  const { title, subtitle, primaryCta, secondaryCta, rows } =
    SERVICES_HERO_CONTENT;

  return (
    <section
      aria-labelledby="services-hero-heading"
      className="w-full border-b border-black/[0.06] bg-gradient-to-b from-white to-[#F8FAFC]"
    >
      <Container className="grid grid-cols-1 items-center gap-12 py-14 sm:py-18 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-12 lg:py-[clamp(48px,6.5vw,92px)]">
        <div className="max-w-[580px]">
          <h1
            id="services-hero-heading"
            className="font-poppins text-[32px] font-semibold leading-[1.12] tracking-[-0.8px] text-[#0B2233] sm:text-[42px] sm:tracking-[-1.2px] lg:text-[clamp(40px,3.6vw,54px)] lg:leading-[1.1] lg:tracking-[-1.6px]"
          >
            {title}
          </h1>

          <p className="mt-5 max-w-[440px] font-poppins text-[15px] leading-[1.65] text-[#64748B] sm:text-[16px]">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3.5">
            <Button
              href={primaryCta.href}
              className="h-[46px] w-full rounded-full px-6 text-[14px] font-medium sm:w-auto"
            >
              {primaryCta.label}
            </Button>
            <Button
              href={secondaryCta.href}
              variant="secondary"
              className="h-[46px] w-full rounded-full border border-[#CBD5E1] bg-white px-6 text-[14px] font-medium text-[#0B2233] hover:border-primary/40 sm:w-auto"
            >
              {secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="w-full max-w-[460px] justify-self-center rounded-[20px] border border-[#CBD5E1]/90 bg-white px-6 py-2 shadow-[0_12px_36px_-18px_rgba(11,34,51,0.12)] sm:px-7 lg:justify-self-end">
          <ul className="divide-y divide-black/[0.06]">
            {rows.map((row) => (
              <li key={row.id} className="flex items-center gap-4 py-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9]">
                  <HeroRowIcon icon={row.icon} />
                </span>
                <div className="min-w-0">
                  <p className="font-poppins text-[14px] font-semibold leading-[1.35] text-[#0B2233]">
                    {row.title}
                  </p>
                  <p className="font-poppins text-[12.5px] leading-[1.45] text-[#64748B]">
                    {row.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
