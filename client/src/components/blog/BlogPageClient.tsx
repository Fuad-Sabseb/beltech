"use client";

import { useState } from "react";
import { BlogFeaturedPost } from "@/components/blog/BlogFeaturedPost";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogPostGrid } from "@/components/blog/BlogPostGrid";
import type { BlogFilter } from "@/data/blog";

export function BlogPageClient() {
  const [activeFilter, setActiveFilter] = useState<BlogFilter>("All Articles");

  return (
    <>
      <BlogHero
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
      />
      <BlogFeaturedPost />
      <BlogPostGrid activeFilter={activeFilter} />
    </>
  );
}
