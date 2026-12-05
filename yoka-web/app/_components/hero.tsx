"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowRight, ChevronDown, Leaf } from "lucide-react";
import HeroVideo from "./hero-video";
import yogaBanner from "@/assets/images/CC__2175.jpg";
import Link from "next/link";

export default function Hero() {
  const [expanded, setExpanded] = useState(false);
  const story = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: story });
  const toggleStory = contextSafe(() => {
    const open = !expanded;
    setExpanded(open);
    gsap.to(story.current, {
      height: open ? "auto" : "2.7rem",
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 0.45,
      ease: "power2.inOut",
      overwrite: true,
    });
  });

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex  md:min-h-[calc(100svh-88px)] w-full flex-col overflow-hidden bg-white text-[#30372c]"
    >
      <HeroVideo poster={yogaBanner.src} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-white/80 via-white/60 to-white/20 md:from-white/95 md:via-white/60 md:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-white/80 to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] grow items-center px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="w-full md:max-w-5xl">
          <p className="mb-8 flex items-center gap-3 text-[9px] font-medium tracking-[0.24em] text-[#58634a] sm:mb-10 sm:text-sm">
            <span className="h-px w-9 bg-[#8c9778]" /> Welcome to Baan Karuna{" "}
            {/* <span className="text-[#8c9778]">/</span> RAWAI, PHUKET */}
          </p>
          <h1
            id="hero-heading"
            className="font-serif text-[clamp(3.5rem,7vw,5rem)] font-normal leading-[0.98] tracking-[-0.05em]"
          >
            Yoga, Reformer Pilates & sound healing
            <br />
            <span className="italic text-[#647153]">in Rawai, Phuket</span>
          </h1>
          <p className="mt-3   max-w-full text-sm leading-[1.9] text-[#58634a] sm:mt-4 sm:max-w-2xl sm:text-base">
            Set beneath leafy trees in Rawai, Baan Karuna is a wooden house I’ve
            made into a home for Yoga by Niti. I wanted to create a place where
            you can slow down, enjoy moving your body, and feel welcome from the
            moment you arrive.
          </p>
          <div
            id="hero-story"
            ref={story}
            aria-hidden={!expanded}
            className={`h-[2.7rem] max-w-2xl overflow-hidden motion-safe:transition-[filter] ${expanded ? "" : "blur-[1.5px] [mask-image:linear-gradient(to_bottom,black_25%,transparent)]"}`}
          >
            <div className="my-2 border-l border-[#8c9778] pl-5 text-sm leading-[1.9] text-[#48533b] sm:text-base">
              <p className="mt-3">
                Join me upstairs in our yoga shala to stretch, breathe, and
                unwind, or come downstairs for a small-group Reformer Pilates
                class to build strength and move with more confidence. You can
                also take a quiet moment for yourself with the gentle sounds of
                crystal singing bowls.
              </p>
              <p className="mt-3">
                Whether it’s your first class or you’ve been practicing for
                years, I’d love to welcome you to the house. Come by, say hello,
                and find a class that feels right for you.
              </p>
              <p className="mt-4 font-serif italic">
                See you at Baan Karuna,
                <br />
                Niti
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="hero-story"
            onClick={toggleStory}
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#48533b] hover:underline"
          >
            {expanded ? "Read less" : "Read more"}
            <ChevronDown
              aria-hidden="true"
              className={`size-4 motion-safe:transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </button>
          <div className="mt-5 flex w-full flex-wrap items-center gap-3 sm:gap-5">
            <Button
              asChild
              size="lg"
              className="h-13 gap-8 flex-1 md:flex-none rounded-sm bg-[#48533b] px-6 text-xs font-normal tracking-wide text-[#fffef5] shadow-none hover:bg-[#303c26] sm:px-7"
            >
              <Link href="/yoga-time">
                Find your class{" "}
                <ArrowUpRight className="size-4" strokeWidth={1.5} />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-13 gap-5 flex-1 md:flex-none rounded-sm border-[#aab69a]/70 bg-white/55 px-6 text-xs font-normal tracking-wide text-[#48533b] shadow-none hover:bg-white sm:px-7"
            >
              <Link href="/signup">
                Join the studio{" "}
                <ArrowRight className="size-3.5" strokeWidth={1.5} />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pb-6 sm:px-10 sm:pb-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-[#738061]/25 pt-5 text-[#58634a]">
          <div className="flex items-center gap-3">
            <Leaf className="size-5" strokeWidth={1} aria-hidden="true" />
            <span className="font-serif text-lg italic">
              A little more balance.
            </span>
          </div>
          <div className="hidden md:flex flex-wrap gap-x-6 gap-y-2 text-[9px] tracking-[0.13em] sm:gap-x-10">
            <span>
              01 <span className="ml-2">MOVE MINDFULLY</span>
            </span>
            <span>
              02 <span className="ml-2">EAT WELL</span>
            </span>
            <span>
              03 <span className="ml-2">FEEL CONNECTED</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
