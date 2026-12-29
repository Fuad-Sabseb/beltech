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
            className="text-[44px] sm:text-[48px] lg:text-[52px] font-bold leading-[1.1] tracking-[-1.56px] text-primary"
          >
            {title}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.id}
                className="border-t border-primary pt-5 sm:pt-6"
              >
                <h3 className="text-[22px] font-bold leading-[1.3] text-primary font-roboto">
                  {item.question}
                </h3>
                <p className="mt-4 text-[17px] leading-[1.6] text-[#3B3B3B] font-roboto">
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
