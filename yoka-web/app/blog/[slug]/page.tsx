import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { cache } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Clock3,
  Leaf,
} from "lucide-react";
import { blogService, blogDate, blogImageUrl } from "@/service/blog.service";
import BlogViews from "@/components/blog/blog-views";
import BlogCover from "@/components/blog/blog-cover";
import ArticleContent, {
  MARKDOWN_PREFIX,
} from "@/components/blog/article-content";

import ArticleGrid from "@/components/blog/article-grid";
import yoga from "@/assets/images/about/class.webp";

export const dynamic = "force-dynamic";
const getPost = cache(async (slug: string) => {
  try {
    return await blogService.get(slug);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) notFound();
    throw error;
  }
});
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = await getPost((await params).slug);
  const metadata = pageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    noIndex: post.noIndex,
    path: post.canonicalUrl || `/blog/${encodeURIComponent(post.slug)}`,
    image: post.coverImage ? blogImageUrl(post.coverImage) : undefined,
  });
  return {
    ...metadata,
    keywords: post.seoKeywords
      ? post.seoKeywords
          .split(",")
          .map((word) => word.trim())
          .filter(Boolean)
      : undefined,
    authors: [{ name: post.author || "Yoga By Niti" }],
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      authors: [post.author || "Yoga By Niti"],
      ...(post.publishedAt ? { publishedTime: post.publishedAt } : {}),
      modifiedTime: post.updatedAt,
    },
  };
}
export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const [post, latest] = await Promise.all([
    getPost(slug),
    blogService.list().catch(() => null),
  ]);
  const related =
    latest?.data.filter((item) => item.slug !== slug).slice(0, 3) || [];
  const readingMinutes = Math.max(
    1,
    Math.ceil(post.content.replace(MARKDOWN_PREFIX, "").length / 900),
  );

  return (
    <main className="bg-[#f8f7f3] px-5 pb-16 pt-7 text-[#30372c] sm:px-7 md:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.seoDescription || post.excerpt,
            mainEntityOfPage:
              post.canonicalUrl || `${SITE_URL}/blog/${post.slug}`,
            ...(post.coverImage
              ? { image: [blogImageUrl(post.coverImage)] }
              : {}),
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            author: { "@type": "Person", name: post.author || "Yoga By Niti" },
            publisher: { "@type": "Organization", name: "Yoga By Niti" },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-[1184px]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-[#59634b] hover:text-[#30372c]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All articles
        </Link>
        <article>
          <header className="grid items-center gap-8 border-[#dedfd4] pt-8 md:pt-10 lg:border-b lg:pb-14 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <div className="min-w-0">
              <p className="mb-5 flex items-center gap-3 text-[10px] tracking-[0.22em] text-[#626e50]">
                <span className="h-px w-8 bg-[#9aa786]" />
                YOGA BY NITI JOURNAL
              </p>
              <h1 className="text-balance font-serif text-4xl leading-[1.1] tracking-[-0.035em] wrap-anywhere sm:text-5xl xl:text-6xl">
                {post.title}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-sm leading-[1.9] wrap-anywhere text-[#5c6255] md:text-base">
                {post.excerpt}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 text-xs text-[#626e55]">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e9ecdf]">
                    <Leaf size={18} strokeWidth={1.3} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium wrap-anywhere text-[#48533b]">
                      {post.author || "Yoga By Niti"}
                    </p>
                    {post.publishedAt && (
                      <time className="mt-1 block" dateTime={post.publishedAt}>
                        {blogDate(post.publishedAt)}
                      </time>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 size={14} aria-hidden="true" />
                    {readingMinutes} min read
                  </span>
                  <BlogViews slug={post.slug} initialViews={post.views} />
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-md">
              <BlogCover
                src={post.coverImage ? blogImageUrl(post.coverImage) : undefined}
                title={post.coverAlt || post.title}
                priority
              />
            </div>
          </header>
          <div className="py-8 lg:py-16">
            <ArticleContent content={post.content} />
          </div>
        </article>

        <section
          aria-labelledby="booking-invitation"
          className="grid overflow-hidden rounded-md bg-[#303a2b] text-[#fffdf2] md:grid-cols-2"
        >
          <div className="flex flex-col items-start justify-center px-6 py-10 sm:p-10 lg:p-14">
            <p className="mb-5 text-[10px] tracking-[0.22em] text-[#c7d2b4]">
              YOGA IN RAWAI
            </p>
            <h2
              id="booking-invitation"
              className="font-serif text-4xl tracking-tight lg:text-5xl"
            >
              Join us on the mat.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-[1.9] text-[#d4dcc8]">
              Explore this week’s classes at Baan Karuna and find a time
              that works for you.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/yoga-time"
                className="inline-flex items-center gap-5 rounded-full bg-[#f8f7f3] px-6 py-3.5 text-sm text-[#30372c] transition-colors hover:bg-[#d4dcc8]"
              >
                View class schedule
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="text-xs underline underline-offset-4"
              >
                New to yoga? Get in touch
              </Link>
            </div>
          </div>
          <div className="relative min-h-64 md:min-h-96">
            <Image
              src={yoga.src}
              alt="Practicing together at Yoga By Niti"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </section>

        {related.length > 0 && (
          <section
            aria-labelledby="more-stories"
            className="mt-16 border-t border-[#dedfd4] pt-10 md:mt-20 md:pt-14"
          >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <h2
                id="more-stories"
                className="font-serif text-3xl tracking-tight sm:text-4xl"
              >
                More from the journal
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-3 text-sm text-[#48563a] hover:underline"
              >
                View all articles
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <ArticleGrid posts={related} />
          </section>
        )}
      </div>
    </main>
  );
}
