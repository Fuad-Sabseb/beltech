import { SERVICES_FAQ_CONTENT } from "@/data/services";

export function ServicesFaq() {
  const { title, items } = SERVICES_FAQ_CONTENT;

  return (
    <section
      aria-labelledby="services-faq-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <h2
            id="services-faq-heading"
            className="text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-primary sm:text-[38px] lg:text-[48px]"
          >
            {title}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.id}
                className="border-t border-primary pt-5 sm:pt-6"
              >
                <h3 className="text-[18px] font-semibold leading-[1.35] text-primary sm:text-[20px]">
                  {item.question}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#3B3B3B] sm:text-[16px]">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
