import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] bg-[#f8f7f3] px-6 py-28 text-center text-[#30372c]">
      <p className="text-[10px] tracking-[0.22em] text-[#626e50]">404 · JOURNAL</p>
      <h1 className="mt-4 font-serif text-4xl tracking-tight">Article not found</h1>
      <p className="mt-4 text-sm text-[#5c6255]">
        This article may not be published yet or may have been removed.
      </p>
      <Link
        href="/blog"
        className="mt-7 inline-block rounded-full bg-[#48533b] px-6 py-3 text-sm text-white hover:bg-[#303c26]"
      >
        View all articles
      </Link>
    </main>
  );
}
