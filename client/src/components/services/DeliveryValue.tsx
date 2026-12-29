import {
  ChartLine,
  CodeXml,
  GraduationCap,
  LayoutGrid,
  Zap,
} from "lucide-react";
import {
  SERVICES_VALUE_CONTENT,
  type ServiceValueIcon,
} from "@/data/services";

const VALUE_ICONS: Record<ServiceValueIcon, typeof Zap> = {
  chart: ChartLine,
  grid: LayoutGrid,
  code: CodeXml,
  graduation: GraduationCap,
  zap: Zap,
};

export function DeliveryValue() {
  const { eyebrow, title, items } = SERVICES_VALUE_CONTENT;

  return (
    <section
      aria-labelledby="delivery-value-heading"
      className="w-full bg-white pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="text-[18px] font-semibold uppercase leading-tight tracking-[0.052em] text-primary sm:text-[22px] lg:text-[30px]">
          {eyebrow}
        </p>
        <h2
          id="delivery-value-heading"
          className="mt-3 max-w-[1124px] text-[30px] font-semibold leading-tight text-black sm:text-[38px] lg:mt-4 lg:text-[48px]"
        >
          {title}
        </h2>

        <div className="mx-auto mt-10 grid max-w-[1088px] grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-6">
          {items.map((item) => {
            const Icon = VALUE_ICONS[item.icon];
            const isWide = item.layout === "wide";

            return (
              <div
                key={item.id}
                className={`flex flex-col rounded-2xl border border-primary/40 bg-white ${
                  isWide
                    ? "px-6 pb-6 pt-4 md:col-span-1 lg:col-span-3 lg:min-h-[209px]"
                    : "min-h-[186px] justify-between p-6 md:col-span-1 lg:col-span-2"
                }`}
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/5 bg-[linear-gradient(135deg,#ffffff_0%,#f3f8fc_100%)] shadow-[0_8px_18px_-12px_rgba(16,31,56,0.25)]">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </span>

                <div className={isWide ? "mt-4" : ""}>
                  <h3
                    className={`font-bold text-navy font-plus-jakarta-sans ${
                      isWide
                        ? "text-[18px] leading-[1.56]"
                        : "text-[16px] leading-[1.5]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.43] text-[#4A5567]">
                    {item.description}
                  </p>

                  {item.tags ? (
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Capabilities">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-[rgba(156,196,221,0.4)] px-[13px] py-[5px] text-[13px] leading-[1.5] text-[#081C2B] font-poppins"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
