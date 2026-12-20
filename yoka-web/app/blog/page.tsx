import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, BookOpen } from "lucide-react";
import { blogService } from "@/service/blog.service";
import StudioPageLayout from "@/components/layout/studio-page-layout";
import ArticleGrid from "@/components/blog/article-grid";
import journal from "@/assets/images/banner/journal.webp";

export const dynamic = "force-dynamic";
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[];
    search?: string | string[];
  }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const page = Math.min(
    100000,
    Math.max(
      1,
      Number.parseInt(
        typeof params.page === "string" ? params.page : "1",
        10,
      ) || 1,
    ),
  );
  const search = typeof params.search === "string" ? params.search.trim() : "";
  return pageMetadata({
    title:
      page > 1
        ? `Yoga & Wellbeing Journal — Page ${page}`
        : "Yoga & Wellbeing Journal",
    description:
      "Explore yoga stories, wellbeing tips, and inspiration for a balanced life from Yoga By Niti in Phuket.",
    path: page > 1 ? `/blog?page=${page}` : "/blog",
    noIndex: !!search,
  });
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[];
    search?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const page = Math.min(
    100000,
    Math.max(
      1,
      Number.parseInt(
        typeof params.page === "string" ? params.page : "1",
        10,
      ) || 1,
    ),
  );
  const search = (typeof params.search === "string" ? params.search : "")
    .slice(0, 100)
    .trim();
  const result = await blogService.list(page, search);
  const pageUrl = (value: number) =>
    `/blog?${new URLSearchParams({ page: String(value), ...(search ? { search } : {}) })}`;
  return (
    <StudioPageLayout
      eyebrow="YOGA BY NITI · RAWAI, PHUKET"
      title="Our journal."
      image={journal.src}
      description="Stories from our studio in Rawai, practical tips for your first class and ideas for bringing yoga into everyday life."
    >
      <section aria-labelledby="journal-heading">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-6 border-b border-[#dedfd4] pb-6">
          <div className="min-w-0 flex-1 basis-64">
            <p className="mb-3 text-[10px] tracking-[0.22em] text-[#626e50]">
              {result.pagination.total} {result.pagination.total === 1 ? "ARTICLE" : "ARTICLES"}
            </p>
            <h2
              id="journal-heading"
              className="font-serif text-3xl tracking-tight wrap-anywhere sm:text-4xl"
            >
              {search ? `Results for “${search}”` : "Latest articles"}
            </h2>
          </div>
          <form
            action="/blog"
            role="search"
            className="flex w-full items-center rounded-full border border-[#cdd2c1] bg-white/60 p-1 focus-within:ring-2 focus-within:ring-[#798765] sm:w-80"
          >
            <label htmlFor="search-blog" className="sr-only">
              Search articles
            </label>
            <input
              key={search}
              id="search-blog"
              type="search"
              name="search"
              defaultValue={search}
              maxLength={100}
              placeholder="Search articles"
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-base outline-none placeholder:text-[#69725f] sm:text-sm"
            />
            <button
              aria-label="Search"
              className="rounded-full bg-[#48533b] p-3 text-white transition-colors hover:bg-[#303c26]"
            >
              <Search size={17} aria-hidden="true" />
            </button>
          </form>
        </div>
        {result.data.length ? (
          <ArticleGrid posts={result.data} />
        ) : (
          <div className="rounded-md bg-[#eef0e7] px-6 py-16 text-center">
            <BookOpen
              className="mx-auto mb-5 text-[#91a17f]"
              size={36}
              strokeWidth={1.3}
            />
            <h3 className="font-serif text-3xl">
              {search
                ? "No matching stories found"
                : "New stories are on their way"}
            </h3>
            <p className="mt-3 text-sm text-[#5c6255]">
              {search
                ? "Try a different search or explore all articles"
                : "Come back soon for stories and inspiration from Yoga By Niti"}
            </p>
            {(search || page > 1) && (
              <Link
                className="mt-6 inline-block text-sm underline"
                href="/blog"
              >
                View all articles
              </Link>
            )}
          </div>
        )}
        {result.pagination.pages > 1 && (
          <nav
            aria-label="Article pages"
            className="mt-14 flex flex-wrap items-center justify-center gap-3 text-xs sm:gap-6 sm:text-sm"
          >
            {page > 1 && (
              <Link
                href={pageUrl(page - 1)}
                className="flex items-center gap-2 rounded-full border border-[#cdd2c1] px-3 py-3 hover:bg-[#eef0e7] sm:px-4"
              >
                <ArrowLeft size={16} />
                Previous
              </Link>
            )}
            <span>
              Page {page} / {result.pagination.pages}
            </span>
            {page < result.pagination.pages && (
              <Link
                href={pageUrl(page + 1)}
                className="flex items-center gap-2 rounded-full border border-[#cdd2c1] px-3 py-3 hover:bg-[#eef0e7] sm:px-4"
              >
                Next
                <ArrowRight size={16} />
              </Link>
            )}
          </nav>
        )}
      </section>
    </StudioPageLayout>
  );
}
