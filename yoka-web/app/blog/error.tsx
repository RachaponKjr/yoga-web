"use client";

export default function BlogError({ reset }: { reset: () => void }) {
  return (
    <main className="min-h-[60vh] bg-[#f8f7f3] px-6 py-28 text-center text-[#30372c]">
      <h1 className="font-serif text-4xl tracking-tight">Unable to load articles</h1>
      <p className="mt-4 text-sm text-[#5c6255]">Please try again in a moment.</p>
      <button
        onClick={reset}
        className="mt-7 rounded-full bg-[#48533b] px-6 py-3 text-sm text-white hover:bg-[#303c26]"
      >
        Try again
      </button>
    </main>
  );
}
