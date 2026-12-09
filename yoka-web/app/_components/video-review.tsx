"use client";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

const videoList = [
  "/video/818290031.294538.mp4",
  "/video/818290034.400471.mp4",
  "/video/818290038.351142.mp4",
  "/video/818290041.873012.mp4",
];

const VideoSlide = ({ url }: { url: string }) => (
  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-md border border-[#dedfd4] bg-[#30372c]/80">
    <video
      src={url}
      poster={url.replace(/\.mp4$/, ".jpg")}
      controls
      playsInline
      preload="metadata"
      className="h-full w-full object-contain"
    />
  </div>
);

const VideoReview = () => {
  return (
    <div className="container mx-auto py-12 px-4">
      <Swiper
        spaceBetween={24}
        slidesPerView={1.5}
        breakpoints={{
          640: { slidesPerView: 2.3 },
          1024: { slidesPerView: 4 },
        }}
        className="pb-12 overflow-visible!"
      >
        {videoList.map((url) => (
          <SwiperSlide key={url}>
            <VideoSlide url={url} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default VideoReview;
