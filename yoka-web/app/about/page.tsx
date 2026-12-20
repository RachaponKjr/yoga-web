import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import StudioPageLayout from "@/components/layout/studio-page-layout";
import studio from "@/assets/images/about/studio.webp";
import teacher from "@/assets/images/about/teacher.webp";
import yogaClass from "@/assets/images/about/class.webp";
import bowls from "@/assets/images/about/bowls.webp";
import BookingBanner from "../_components/booking-banner";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Meet Nitikarn Thachina, founder of Yoga By Niti, and take a look inside our new yoga studio in Rawai, Phuket. All levels are welcome.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <StudioPageLayout
        eyebrow="YOGA BY NITI · RAWAI, PHUKET"
        image={studio.src}
        title="Our story."
        description="More than ten years ago, Niti began sharing her yoga practice in Rawai. Today, the same community welcomes you to Baan Karuna, our new home in Phuket."
      >
        <div className="space-y-16 md:space-y-24">
          <section className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
            <Image
              src={teacher}
              alt="A smiling teacher framed by the wooden studio doorway"
              className="aspect-5/4 w-full rounded-md object-cover md:aspect-square"
            />
            <div className="max-w-lg">
              <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#626e50]">
                Founder &amp; teacher
              </p>
              <h2 className="font-serif text-4xl tracking-tight md:text-5xl lg:text-6xl">
                Meet <em className="text-[#717e5d]">Niti.</em>
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-loose text-[#5c6255] lg:text-base lg:leading-loose">
                <p>
                  Nitikarn Thachina founded Yoga By Niti in Rawai and still
                  teaches here today. Over the years, people from around the
                  world have joined her on the mat. Some come for a single
                  class while visiting Phuket. Others return week after week.
                </p>
                <p>
                  In Niti’s classes, a familiar pose can feel different each
                  day. She invites you to notice the small things, like where
                  you hold tension or when you begin to hold your breath.
                  Sometimes a softer bend in the knees is all it takes to feel
                  more at ease.
                </p>
                <p>
                  If you’re new to yoga, you’re welcome to start here. You can
                  pause, ask questions and take your time finding a version of
                  each pose that feels right for you.
                </p>
              </div>
              <Link
                href="/yoga-time"
                className="mt-7 inline-flex items-center gap-3 border-b border-[#98a489] pb-1 text-sm text-[#48563a] hover:border-current"
              >
                View class schedule <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section className="border-t border-[#dedfd4] pt-12 md:pt-16">
            <div className="mb-8 grid items-end gap-5 md:grid-cols-2 md:gap-12 lg:gap-20">
              <div>
                <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#626e50]">
                  Our new studio
                </p>
                <h2 className="font-serif text-4xl tracking-tight md:text-5xl lg:text-6xl">
                  Baan Karuna
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-loose text-[#5c6255] lg:text-base lg:leading-loose">
                At Baan Karuna, tall windows look out onto the trees and
                sunlight falls across the wooden floor. A row of singing bowls
                sits by the window, just beside the mats. Come a little early
                to meet your teacher, find a favourite spot and settle in
                before class.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-5">
              <Image
                src={yogaClass}
                alt="Students on their mats during a group class in Rawai"
                className="col-span-2 aspect-square w-full rounded-md object-cover sm:aspect-3/2"
              />
              <Image
                src={bowls}
                alt="Singing bowls beside the studio windows"
                className="h-full w-full rounded-md object-cover object-bottom"
              />
            </div>
          </section>

          <section>
            <h2 className="mb-6 font-serif text-3xl tracking-tight md:text-4xl">
              Find us in Rawai
            </h2>
            <iframe
              title="Yoga By Niti studio location in Rawai, Phuket"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4169.304858048394!2d98.3200239!3d7.7772387999999975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3050292de3a967d3%3A0x4915e36eaa268f2!2sKa-Yee%20Village%20Rawai%20Phuket!5e1!3m2!1sth!2sth!4v1796097043843!5m2!1sth!2sth"
              loading="lazy"
              className="h-72 w-full rounded-md border border-[#dedfd4] md:h-96"
            />
          </section>
        </div>
      </StudioPageLayout>
      <BookingBanner />
    </>
  );
}
