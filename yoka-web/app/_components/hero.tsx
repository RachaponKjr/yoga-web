"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowRight, ChevronDown, Leaf } from "lucide-react";
import Image from "next/image";
import yogaBanner from "@/assets/images/banner/home.webp";
import Link from "next/link";

export default function Hero() {
  const [expanded, setExpanded] = useState(false);
  const story = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.to(story.current, {
        height: expanded ? "auto" : 0,
        duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 0
          : 0.45,
        ease: "power2.inOut",
        overwrite: true,
      });
    },
    { scope: story, dependencies: [expanded] },
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-88px)] w-full flex-col overflow-hidden bg-[#253021] text-[#fffdf2]"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={yogaBanner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_35%] md:object-[62%_35%]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#142013]/80 via-[#192316]/60 to-[#182114]/30 md:from-[#172113]/90 md:via-[#192316]/75 md:via-50% md:to-transparent md:to-80%" />
        <div className="absolute inset-0 bg-linear-to-t from-[#141d12]/80 via-[#141d12]/35 to-transparent md:via-transparent md:via-35%" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] grow items-center px-6 py-10 sm:px-10 md:py-14 lg:px-12 lg:py-20">
        <div className="w-full md:max-w-[62%]">
          <p className="mb-5 flex items-center gap-3 text-[9px] font-medium tracking-[0.24em] text-[#f0f1e5] sm:mb-10 sm:text-sm">
            <span className="h-px w-9 bg-[#c6d4ad]" /> Welcome to Baan Karuna
          </p>
          <h1
            id="hero-heading"
            className="text-balance font-serif text-[clamp(2.125rem,11vw,2.75rem)] md:text-[clamp(2.75rem,5.6vw,5rem)] font-normal leading-[0.98] tracking-[-0.05em]"
          >
            Yoga, Reformer Pilates & sound healing
            <br />
            <span className="italic text-[#d5e4b8]">in Rawai, Phuket</span>
          </h1>
          <p className="mt-3 max-w-full text-sm leading-[1.9] text-[#f0f1e5] sm:mt-4 sm:max-w-2xl sm:text-base">
            Set beneath leafy trees in Rawai, Baan Karuna is a wooden house I’ve
            made into a home for Yoga by Niti. I wanted to create a place where
            you can slow down, enjoy moving your body, and feel welcome from the
            moment you arrive.
          </p>
          <div
            id="hero-story"
            ref={story}
            aria-hidden={!expanded}
            className="h-0 max-w-2xl overflow-hidden"
          >
            <div className="my-2 border-l border-[#c6d4ad]/70 pl-5 text-sm leading-[1.9] text-[#f0f1e5] sm:text-base">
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
            onClick={() => setExpanded((open) => !open)}
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#f0f1e5] hover:underline"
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
              className="h-13 flex-1 gap-2 min-[370px]:gap-3 rounded-sm bg-[#d5e4b8] px-2 min-[370px]:px-3 text-xs font-medium tracking-wide text-[#273123] shadow-none hover:bg-[#e5efcf] sm:gap-8 sm:px-7 md:flex-none"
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
              className="h-13 flex-1 gap-2 min-[370px]:gap-3 rounded-sm border-[#f0f1e5]/65 bg-[#142013]/30 px-2 min-[370px]:px-3 text-xs font-normal tracking-wide text-[#fffdf2] shadow-none hover:bg-[#142013]/60 hover:text-[#fffdf2] sm:gap-5 sm:px-7 md:flex-none"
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
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-[#f0f1e5]/30 pt-5 text-[#f0f1e5]">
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
              02 <span className="ml-2">BREATHE DEEPLY</span>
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
