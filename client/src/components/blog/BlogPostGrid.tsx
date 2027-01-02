import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import {
  BLOG_POSTS_CONTENT,
  type BlogFilter,
  type BlogPostItem,
} from "@/data/blog";

function matchesFilter(post: BlogPostItem, activeFilter: BlogFilter) {
  if (activeFilter === "All Articles") return true;
  if (activeFilter === "Odoo & ERPNext") {
    return post.tag === "Odoo & ERPNext" || post.tag === "ERPNext";
  }
  return post.tag === activeFilter;
}

export function BlogPostGrid({
  activeFilter,
  skipScrollReveal = false,
}: {
  activeFilter: BlogFilter;
  skipScrollReveal?: boolean;
}) {
  const { sectionTitle, readMoreLabel, emptyMessage, items } =
    BLOG_POSTS_CONTENT;
  const filteredPosts = items.filter((post) =>
    matchesFilter(post, activeFilter)
  );

  return (
    <section
      id="all-posts"
      aria-labelledby="all-posts-heading"
      className="w-full scroll-mt-24 bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(140px,17.91vw,267px)]"
    >
      <div className="mx-auto w-full max-w-[1172px] px-5 sm:px-8 lg:px-10">
        <h2
          id="all-posts-heading"
          className="font-poppins text-[26px] font-semibold leading-[1.2] text-[#0B2233] sm:text-[30px] lg:text-[34px]"
        >
          {sectionTitle}
        </h2>

        {filteredPosts.length === 0 ? (
          <div
            key={activeFilter}
            className="animate-blog-filter mt-8 rounded-[22px] border-[0.8px] border-[#0088FF]/40 bg-[#F8FBFE] p-10 text-center"
          >
            <p className="font-poppins text-[15px] text-[#4B5D6B]">
              {emptyMessage}
            </p>
          </div>
        ) : (
          <div
            key={activeFilter}
            className={`${
              skipScrollReveal ? "animate-blog-filter " : ""
            }mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-[30px] lg:grid-cols-3 lg:gap-x-[24px] lg:gap-y-[31px]`}
          >
            {filteredPosts.map((post, index) => {
              const cardEl = (
                <article className="blog-card flex h-full min-h-[462px] flex-col overflow-hidden rounded-[22px] border-[0.8px] border-[#0088FF]/40 bg-white">
                  <div className="relative h-[200px] w-full shrink-0 overflow-hidden bg-[#E2E8F0]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 348px, (min-width: 640px) 50vw, 100vw"
                      className="blog-card-img object-cover transition-transform duration-300 ease-out"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-[26px] pt-[27px] pb-6">
                    <div>
                      <span className="inline-flex rounded-full bg-[#DDEEF8] px-3 py-1 font-poppins text-[12px] font-medium leading-[1.6] text-[#00598A]">
                        {post.tag}
                      </span>
                      <h3 className="mt-3 max-w-[295px] font-poppins text-[19px] font-semibold leading-[1.2] tracking-[-0.38px] text-[#0B2233]">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 font-poppins text-[14px] leading-[1.6] text-[#4B5D6B]">
                        {post.description}
                      </p>
                    </div>

                    <div className="mt-5">
                      <Link
                        href={post.href}
                        className="inline-flex font-poppins text-[13.5px] font-semibold leading-[1.6] text-[#0077B6] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0077B6] rounded-sm"
                      >
                        {readMoreLabel}
                      </Link>
                    </div>
                  </div>
                </article>
              );

              if (skipScrollReveal) {
                return (
                  <div key={post.id} className="h-full">
                    {cardEl}
                  </div>
                );
              }

              return (
                <Reveal
                  key={post.id}
                  variant="card-scale"
                  duration={450}
                  delay={index * 70}
                  className="h-full"
                >
                  {cardEl}
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
