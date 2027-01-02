"use client";

import { useState } from "react";
import { BlogHero } from "@/components/blog/BlogHero";
import type { BlogFilter } from "@/data/blog";

export function BlogPageClient() {
  const [activeFilter, setActiveFilter] = useState<BlogFilter>("All Articles");

  return (
    <>
      <BlogHero
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
      />
    </>
  );
}
