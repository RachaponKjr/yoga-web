import Link from "next/link";
import { ArrowUpRight, Eye } from "lucide-react";
import { blogDate, blogImageUrl, type BlogList } from "@/service/blog.service";
import BlogCover from "./blog-cover";

export default function ArticleGrid({ posts }: { posts: BlogList["data"] }) {
  const single = posts.length === 1;

  return (
    <div
      className={`grid gap-x-8 gap-y-12 ${single ? "" : "md:grid-cols-2"} ${posts.length >= 3 ? "lg:grid-cols-3" : ""}`}
    >
      {posts.map((post) => (
        <article key={post.id} className="min-w-0">
          <Link
            href={`/blog/${post.slug}`}
            className={`group grid h-full gap-5 rounded-md outline-offset-4 focus-visible:outline-[#48533b] ${single ? "md:grid-cols-2 md:items-center md:gap-12" : "grid-rows-[auto_1fr]"}`}
          >
            <div className="overflow-hidden rounded-md">
              <BlogCover
                src={post.coverImage ? blogImageUrl(post.coverImage) : undefined}
                title={post.coverAlt || post.title}
              />
            </div>
            <div className="flex min-w-0 flex-col items-start">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#626e55]">
                {post.publishedAt && (
                  <time dateTime={post.publishedAt} className="tracking-wide">
                    {blogDate(post.publishedAt)}
                  </time>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Eye size={14} aria-hidden="true" />
                  {post.views.toLocaleString()} {post.views === 1 ? "view" : "views"}
                </span>
              </div>
              <h3 className="mt-3 text-balance font-serif text-2xl leading-tight tracking-tight wrap-anywhere transition-colors group-hover:text-[#687654] sm:text-3xl">
                {post.title}
              </h3>
              <p className="mt-3 mb-5 line-clamp-3 text-sm leading-[1.9] wrap-anywhere text-[#5c6255]">
                {post.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-3 border-b border-[#98a489] pb-1 text-sm text-[#48563a] group-hover:border-current">
                Read the story
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
