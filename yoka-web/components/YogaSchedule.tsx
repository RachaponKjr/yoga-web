"use client";
import { videoService } from "@/service/video.service";
import { scheduleImageUrl } from "@/lib/video-content";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function YogaSchedule() {
  const [src, setSrc] = useState("");
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    videoService
      .getAll()
      .then((data) => {
        if (active) setSrc(scheduleImageUrl(data?.url_5));
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  return (
    <section
      aria-labelledby="yoga-schedule-heading"
      className="container mx-auto w-full px-6 md:px-12"
    >
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6 md:gap-8">
          <div className="inline-flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8c9778]" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#737b62]">
              Yoga Schedule
            </span>
          </div>
          <h2
            id="yoga-schedule-heading"
            className="font-serif text-4xl font-normal leading-[1.1] tracking-[-0.025em] text-[#30372c] md:text-6xl"
          >
            Your practice,
            <br />
            <span className="italic text-[#7d8867]">your balance.</span>
          </h2>
          <p className="text-lg text-[#48533b] md:text-xl">December 2026</p>
          <div className="max-w-xl space-y-5 text-sm font-normal leading-[1.9] text-[#73766b] md:text-base">
            <p>
              Make time for mindful movement this December. Explore our monthly
              yoga schedule and find a class that fits your rhythm at Yoga by
              Niti.
            </p>
            <p>
              Whether you are beginning your yoga journey or returning to your
              practice, give yourself space to slow down, breathe deeply, and
              reconnect with your body. Let each session be a moment to step
              away from your daily routine and focus on yourself.
            </p>
            <p>
              As the year comes to a close, create a little room for balance.
              Choose a time that works for you and make mindful movement part of
              your December.
            </p>
          </div>
          <p className="text-sm italic text-[#858d76]">
            Select the timetable to view the full-size schedule.
          </p>
        </div>
        <div className="flex min-w-0 w-full flex-col items-center gap-4">
          {loading ? (
            <p role="status">Loading the timetable…</p>
          ) : failed ? (
            <p role="status">
              Unable to load the timetable. Please try again later.
            </p>
          ) : src ? (
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full max-w-5xl"
              aria-label="Open the full-size timetable"
            >
              <Image
                src={src}
                alt="Yoga By Niti class timetable"
                width={1024}
                height={1024}
                sizes="(min-width: 1024px) 50vw, 100vw"
                onError={() => setFailed(true)}
                className="object-contain mx-auto w-full h-auto rounded-md border border-[#dedfd4]"
              />
            </a>
          ) : (
            <p className="text-[#73766b]">
              The timetable image is not available yet
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
