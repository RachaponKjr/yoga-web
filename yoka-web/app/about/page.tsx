import { pageMetadata } from "@/lib/seo";
import React from "react";
import StudioPageLayout from "@/components/layout/studio-page-layout";
import Image from "next/image";

import banner from "@/assets/images/banner/banner.png";

// import yoga1 from "@/assets/images/gallory/CC__2033.jpg";
// import yoga2 from "@/assets/images/gallory/CC__2048.jpg";
import yoga2_1 from "@/assets/images/gallory/S__62406682.jpg";
import yoga2_2 from "@/assets/images/gallory/S__62406684.jpg";
import yoga3 from "@/assets/images/gallory/CC__2231.jpg";
import yoga4 from "@/assets/images/gallory/CC__2244.jpg";
import yoga5 from "@/assets/images/gallory/CC__2427.jpg";
import BookingBanner from "../_components/booking-banner";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Discover the story of Nitikarn Thachina, Yoga By Niti, and Go Vegan. A welcoming community for mindful movement and plant-based food in Rawai, Phuket.",
  path: "/about",
  noIndex: false,
});

const Page = () => {
  return (
    <>
      <StudioPageLayout
        eyebrow="ROOTED IN CARE, GUIDED BY NATURE"
        image={banner.src}
        title="Our story."
        description="Discover the passion behind Yoga by Niti. Where mindful movement meets wholesome nutrition for a balanced life."
      >
        {/* เพิ่ม gap ให้ห่างขึ้นเพื่อให้ดูโปร่งแม้ภาพจะใหญ่ */}
        <div className="flex flex-col gap-12 md:gap-24 my-4 md:my-8 overflow-hidden">
          {/* --- Section 1: Our Story (Big Overlap) --- */}
          <div className="flex flex-col-reverse lg:flex-row items-center gap-4 lg:gap-20 relative">
            {/* Text Content (ย่อลงเหลือ 40% เพื่อให้ที่รูปภาพเยอะขึ้น) */}
            <div className="w-full lg:w-5/12 flex flex-col gap-8 z-10">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-12 bg-[#9aa786]"></span>
                  <span className="text-[#737b62] font-normal tracking-[0.22em] uppercase text-[10px]">
                    Studio Yoga by Niti
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-normal tracking-[-0.025em] text-[#30372c] leading-[1.1]">
                  Welcome to <br />
                  <span className="text-[#7d8867]">Baan Karuna</span>
                </h2>
              </div>
              <p className="text-sm md:text-base text-[#73766b] leading-[1.9] font-normal">
                Founded and owned by Nitikarn Thachina , Yoga by Neeti has been
                open for over 10 years in Rawai, Phuket.Niti is not only the
                owner, but also a yoga teacher who lives and breathes the
                practice. Her journey with Go vegan Cafe as a personal path and
                slowly grew into a space where people from all over the world
                come to move, breathe, heal, and reconnect with themselves.
                <br />
                <br /> Over the past decade, Yoga by Niti has grown into a warm,
                small, and welcoming community, known for its sincere
                atmosphere, grounded spirituality, and natural way of teaching.
                Here, yoga is not about perfection — it is about presence,
                balance, and real life. Classes are open to all levels, guided
                with care, experience, and heart.
              </p>
              <div className="flex flex-col gap-2 border-l border-[#a4af90] pl-6 py-2">
                <p className="text-xl text-[#58634a] italic font-serif">
                  &quot;Yoga by Niti is more than a yoga studio — it is a living
                  story of dedication, community, and heart.&quot;
                </p>
                <p className="text-xs text-[#7d8867]">
                  - Nitikarn Thachina, Owner
                </p>
              </div>
            </div>

            {/* Image Content (ขยายเป็น 7/12 หรือเกือบ 60% ของจอ) */}
            <div className="w-full lg:w-7/12 relative">
              {/* พื้นหลังตกแต่ง (เอาออกหรือทำให้จางลงเพื่อให้รูปเด่นสุด) */}
              <div className="absolute top-0 right-0 w-[90%] h-full bg-[#F2F0E9]/20 rounded-[3rem] -z-10 transform rotate-1 backdrop-blur-3xl"></div>

              {/* เพิ่มความสูง Container เพื่อรองรับรูปใหญ่ */}
              <div className="relative w-full h-[500px] md:h-[800px] flex items-center">
                {/* Main Image (ขยายเป็น 75% และชิดขวาสุด) */}
                <div className="absolute right-0 top-0 w-[75%] aspect-3/4 rounded-md border border-[#dedfd4] overflow-hidden z-10">
                  <Image
                    src={yoga2_1}
                    alt="Yoga practice at Niti studio"
                    fill
                    className="object-cover hover:scale-[1.025] transition-transform duration-1000 motion-reduce:transform-none"
                  />
                </div>

                {/* Secondary Image (ขยายเป็น 65% และซ้อนทับให้เห็นชัดๆ) */}
                <div className="absolute left-0 bottom-10 md:bottom-20 w-[65%] aspect-4/3 rounded-md border border-[#dedfd4] overflow-hidden border-4 border-[#f8f7f3] z-20">
                  <Image
                    src={yoga2_2}
                    alt="A class at Yoga By Niti"
                    fill
                    className="object-cover hover:scale-[1.025] transition-transform duration-1000 motion-reduce:transform-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* --- Section 2: Ambience (Massive Grid) --- */}
          <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
            {/* Images Content (ให้พื้นที่ 2 ใน 3 ของหน้าจอเลย) */}
            <div className="w-full lg:w-8/12 order-2 lg:order-1">
              <div className="flex gap-2 md:gap-6 items-start">
                {/* Column 1 (Left - ใหญ่เต็มตา) */}
                <div className="w-1/2 flex flex-col gap-6 mt-16 md:mt-32">
                  <div className="w-full aspect-2/3 relative rounded-md overflow-hidden border border-[#dedfd4]">
                    <Image
                      src={yoga5}
                      alt="Interior detail"
                      fill
                      className="object-cover hover:scale-[1.025] transition-transform duration-700 motion-reduce:transform-none"
                    />
                  </div>
                </div>

                {/* Column 2 (Right - ใหญ่เต็มตา) */}
                <div className="w-1/2 flex flex-col gap-2 md:gap-6">
                  <div className="w-full aspect-square relative rounded-md overflow-hidden border border-[#dedfd4]">
                    <Image
                      src={yoga4}
                      alt="Life at Niti studio"
                      fill
                      className="object-cover hover:scale-[1.025] transition-transform duration-700 motion-reduce:transform-none"
                    />
                  </div>
                  <div className="w-full aspect-3/4 relative rounded-md overflow-hidden border border-[#dedfd4]">
                    <Image
                      src={yoga3}
                      alt="Yoga By Niti community"
                      fill
                      className="object-cover hover:scale-[1.025] transition-transform duration-700 motion-reduce:transform-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content (ย่อพื้นที่ Text ลง เพื่อให้รูปใหญ่ขึ้น) */}
            <div className="w-full lg:w-6/12 flex flex-col gap-8 order-1 lg:order-2 lg:sticky lg:top-32">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-12 bg-[#9aa786]"></span>
                  <span className="text-[#737b62] font-normal tracking-[0.22em] uppercase text-[10px]">
                    Restaurant
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-serif font-normal tracking-[-0.025em] text-[#30372c] leading-[1.1]">
                  The Story of Go Vegan &
                  <span className="italic text-[#7d8867]"> Yoga by Niti</span>
                </h2>
              </div>
              <p className="text-sm md:text-base text-[#73766b] leading-[1.9] font-normal">
                After more than 10 years of teaching yoga,Niti naturally
                expanded her vision into another form of healing — food.
                <br /> <br />
                Go Vegan was created from the same values as Yoga by Niti:
                mindfulness, compassion, and respect for the body and nature.
                <br />
                <br /> Go Vegan and Yoga by Niti are located in the same
                building and share the same owner, the same heart, and the same
                philosophy. Together, they form a unique space in Rawai, Phuket
                — where yoga practice and plant-based food support each other in
                a simple, natural way.
              </p>
            </div>
          </div>
          {/* --- Banner Item --- */}
          {/* <div className="w-full">
          <BannerItem className="bg-[#8ba888]!" />
        </div> */}
          <div className="w-full aspect-video md:aspect-16/6 overflow-hidden rounded-md border border-[#dedfd4] bg-[#e9ecdf]">
            <iframe
              title="Yoga By Niti studio location in Rawai, Phuket"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4169.304858048394!2d98.3200239!3d7.7772387999999975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3050292de3a967d3%3A0x4915e36eaa268f2!2sKa-Yee%20Village%20Rawai%20Phuket!5e1!3m2!1sth!2sth!4v1796097043843!5m2!1sth!2sth"
              width="600"
              height="450"
              style={{ border: "0" }}
              loading="lazy"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </StudioPageLayout>
      <BookingBanner />
    </>
  );
};

export default Page;
