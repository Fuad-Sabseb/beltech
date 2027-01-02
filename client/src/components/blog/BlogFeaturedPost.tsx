import Image from "next/image";
import Link from "next/link";
import { BLOG_FEATURED_POST } from "@/data/blog";

export function BlogFeaturedPost() {
  const { sectionTitle, tag, title, description, ctaLabel, ctaHref, image } =
    BLOG_FEATURED_POST;

  return (
    <section
      id="recent-post"
      aria-labelledby="recent-post-heading"
      className="w-full scroll-mt-24 bg-white pt-10 pb-8 sm:pt-14 lg:pt-[74px] lg:pb-[48px]"
    >
      <div className="mx-auto w-full max-w-[1172px] px-5 sm:px-8 lg:px-10">
        <h2
          id="recent-post-heading"
          className="font-poppins text-[26px] font-semibold leading-[1.2] text-[#0B2233] sm:text-[30px] lg:text-[34px]"
        >
          {sectionTitle}
        </h2>

        <article className="mt-7 grid grid-cols-1 overflow-hidden rounded-[22px] border-[0.8px] border-[#0078B7] bg-white lg:mt-[36px] lg:min-h-[360px] lg:grid-cols-[minmax(0,572fr)_minmax(0,520fr)]">
          <div className="flex items-center justify-center bg-[#07172E]">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 572px, 100vw"
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:px-10 lg:py-10">
            <div>
              <span className="inline-flex rounded-full bg-[#DDEEF8] px-3 py-1 font-poppins text-[12px] font-medium leading-[1.6] text-[#00598A]">
                {tag}
              </span>
              <h3 className="mt-3 font-poppins text-[22px] font-semibold leading-[1.2] text-[#0B2233] sm:text-[28px] lg:text-[32px]">
                {title}
              </h3>
              <p className="mt-2.5 font-poppins text-[14px] leading-[1.6] text-[#4B5D6B]">
                {description}
              </p>
            </div>

            <div className="mt-6">
              <Link
                href={ctaHref}
                className="inline-flex font-poppins text-[16px] font-semibold leading-[1.6] text-[#0077B6] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0077B6] rounded-sm"
              >
                {ctaLabel}
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
