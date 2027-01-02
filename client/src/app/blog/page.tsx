import type { Metadata } from "next";
import { BlogPageClient } from "@/components/blog/BlogPageClient";

export const metadata: Metadata = {
  title: "Blog | BelTech Solutions",
  description:
    "Practical guides for running your operations — ERP software, payroll compliance, and digital operations in Ethiopia.",
};

export default function BlogPage() {
  return <BlogPageClient />;
}
