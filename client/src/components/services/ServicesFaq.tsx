import { Container } from "@/components/ui/Container";
import { SERVICES_FAQ_CONTENT } from "@/data/services";

export function ServicesFaq() {
  const { title, items } = SERVICES_FAQ_CONTENT;

  return (
    <section
      aria-labelledby="services-faq-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(24px,4.5dvh,64px)]"
    >
      <Container>
        <div>
          <h2
            id="services-faq-heading"
            className="text-[26px] sm:text-[32px] lg:text-[clamp(28px,4.4dvh,42px)] font-bold leading-[1.1] tracking-[-1px] text-primary"
          >
            {title}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:mt-[clamp(18px,3.2dvh,44px)] lg:grid-cols-3 lg:gap-y-[clamp(18px,3dvh,36px)]">
            {items.map((item) => (
              <article
                key={item.id}
                className="border-t border-primary pt-5 sm:pt-6 lg:pt-[clamp(12px,2dvh,22px)]"
              >
                <h3 className="text-[20px] font-bold leading-[1.3] text-primary font-roboto lg:text-[clamp(17px,2.2dvh,20px)]">
                  {item.question}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.6] text-[#3B3B3B] font-roboto sm:text-[16px] lg:mt-[clamp(8px,1.5dvh,16px)] lg:text-[clamp(14px,1.9dvh,16px)]">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
