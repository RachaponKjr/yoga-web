/* eslint-disable @next/next/no-img-element */
import type { Element, Root, RootContent } from "hast";
import { MarkdownAsync } from "react-markdown";
import remarkGfm from "remark-gfm";
import { ChevronDown } from "lucide-react";
import { blogImageUrl } from "@/service/blog.service";
import "./article-content.css";

export const MARKDOWN_PREFIX = "<!-- yoka:markdown:v1 -->\n";

function headingText(node: RootContent): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(headingText).join("");
  return "";
}

function indexSections(tree: Root) {
  const blocks = tree.children.filter((node): node is Element => node.type === "element");
  const headings = blocks.filter((block) => ["h1", "h2"].includes(block.tagName));

  // Older posts use standalone bold paragraphs in place of section headings.
  if (!headings.length) {
    const candidates = blocks.filter((block) => {
      const child = block.children[0];
      return (
        block.tagName === "p" &&
        block.children.length === 1 &&
        child?.type === "element" &&
        child.tagName === "strong"
      );
    });
    if (candidates.length < 2) return [];
    for (const block of candidates) {
      const child = block.children[0];
      if (child.type === "element") block.children = child.children;
      headings.push(block);
    }
  }

  return headings.map((heading, index) => {
    const id = `section-${index + 1}`;
    heading.tagName = "h2";
    heading.properties.id = id;
    return { id, title: headingText(heading).trim() };
  }).filter((section) => section.title);
}

export default async function ArticleContent({ content }: { content: string }) {
  if (!content.startsWith(MARKDOWN_PREFIX)) {
    return (
      <div className="article-content mx-auto max-w-3xl">
        {content.split(/\r?\n\s*\r?\n/).map((text, index) => (
          <p key={index} className="article-plain">{text}</p>
        ))}
      </div>
    );
  }

  let sections: ReturnType<typeof indexSections> = [];
  const body = await MarkdownAsync({
    children: content.slice(MARKDOWN_PREFIX.length),
    remarkPlugins: [remarkGfm],
    rehypePlugins: [() => (tree) => { sections = indexSections(tree); }],
    skipHtml: true,
    components: {
      h1: ({ children }) => <h2>{children}</h2>,
      a: ({ href, children }) => (
        <a href={href} rel="noopener noreferrer">{children}</a>
      ),
      img: ({ src, alt, title }) =>
        typeof src === "string" && src ? (
          <img src={blogImageUrl(src)} alt={alt || ""} title={title} loading="lazy" />
        ) : null,
      table: ({ children }) => <div className="article-table"><table>{children}</table></div>,
    },
  });

  if (sections.length < 2) {
    return <div className="article-content mx-auto max-w-3xl">{body}</div>;
  }

  const links = (
    <ol className="space-y-4">
      {sections.map(({ id, title }, index) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="group flex items-baseline gap-4 text-sm leading-relaxed text-[#59634b] hover:text-[#30372c]"
          >
            <span aria-hidden="true" className="text-[11px] text-[#717e5d]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="wrap-anywhere underline-offset-4 group-hover:underline">{title}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="mx-auto grid max-w-3xl gap-9 lg:max-w-none lg:grid-cols-[1fr_2.6fr] lg:gap-16 xl:gap-24">
      <nav aria-label="In this article" className="lg:sticky lg:top-32 lg:self-start">
        <details className="group border-y border-[#dedfd4] py-4 lg:hidden">
          <summary className="flex cursor-pointer items-center justify-between text-sm">
            In this article
            <ChevronDown size={16} className="group-open:rotate-180" />
          </summary>
          <div className="pt-5">{links}</div>
        </details>
        <div className="hidden max-h-[calc(100dvh-10rem)] overflow-y-auto lg:block">
          <p className="mb-5 border-b border-[#dedfd4] pb-4 text-[10px] tracking-[0.22em] text-[#626e50]">
            IN THIS ARTICLE
          </p>
          {links}
        </div>
      </nav>
      <div className="article-content min-w-0 max-w-3xl">{body}</div>
    </div>
  );
}
