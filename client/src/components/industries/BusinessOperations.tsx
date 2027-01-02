import {
  BUSINESS_OPERATIONS_CONTENT,
  type BusinessOperationItem,
} from "@/data/industries";

function OperationIcon({ icon }: { icon: BusinessOperationItem["icon"] }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-5 w-5 text-[#0F172A]",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "finance":
      return (
        <svg {...common}>
          <path d="M12 2v20" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    case "sales":
      return (
        <svg {...common}>
          <path d="M22 7 13.5 15.5 8.5 10.5 2 17" />
          <path d="M16 7h6v6" />
        </svg>
      );
    case "procurement":
      return (
        <svg {...common}>
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    case "people":
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "inventory":
      return (
        <svg {...common}>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      );
    case "project":
      return (
        <svg {...common}>
          <path d="m9 11 3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
  }
}

export function BusinessOperations() {
  const { eyebrow, title, subtitle, items } = BUSINESS_OPERATIONS_CONTENT;

  return (
    <section
      aria-labelledby="business-operations-heading"
      className="w-full bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-[79px] lg:pb-[120px]"
    >
      <div className="mx-auto w-full max-w-[1252px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1116px] flex-col items-center text-center">
          <p className="text-[16px] font-bold uppercase leading-[1.2] tracking-[0.8px] text-[#0072BC] sm:text-[20px] lg:text-[25px]">
            {eyebrow}
          </p>
          <h2
            id="business-operations-heading"
            className="mt-2 text-[28px] font-extrabold leading-[1.1] text-[#0F172A] sm:text-[36px] lg:text-[45px]"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-[1116px] text-[14px] leading-[1.6] text-[#475569] sm:text-[15px]">
            {subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 lg:mt-[88px] lg:grid-cols-3 lg:gap-[20px]">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex min-h-[184px] flex-col rounded-[14px] border-[0.8px] border-[#E2E8F0] bg-[#F4F7FA] p-6"
            >
              <span className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] bg-[#E0F2FE]">
                <OperationIcon icon={item.icon} />
              </span>
              <h3 className="mt-5 text-[16.8px] font-bold leading-[1.6] text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#64748B]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
