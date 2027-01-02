"use client";

import { useState } from "react";
import { BlogCta } from "@/components/blog/BlogCta";
import { BlogFeaturedPost } from "@/components/blog/BlogFeaturedPost";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogPostGrid } from "@/components/blog/BlogPostGrid";
import type { BlogFilter } from "@/data/blog";

export function BlogPageClient() {
  const [activeFilter, setActiveFilter] = useState<BlogFilter>("All Articles");
  const [hasFiltered, setHasFiltered] = useState(false);

  function handleSelectFilter(filter: BlogFilter) {
    setActiveFilter(filter);
    setHasFiltered(true);
  }

  return (
    <>
      <BlogHero
        activeFilter={activeFilter}
        onSelectFilter={handleSelectFilter}
      />
      <BlogFeaturedPost />
      <BlogPostGrid
        activeFilter={activeFilter}
        skipScrollReveal={hasFiltered}
      />
      <BlogCta />
    </>
  );
}
