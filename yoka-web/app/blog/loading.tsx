export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading articles"
      className="min-h-[70vh] bg-[#f8f7f3]"
    >
      <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-7 md:py-16">
        <p role="status" className="font-serif text-3xl text-[#48533b]">
          Loading stories…
        </p>
        <div className="mt-9 grid gap-8 border-t border-[#dedfd4] pt-8 motion-safe:animate-pulse md:grid-cols-2">
          {[1, 2].map((item) => (
            <div key={item} className="aspect-[16/10] rounded-md bg-[#e9ecdf]" />
          ))}
        </div>
      </div>
    </main>
  );
}
