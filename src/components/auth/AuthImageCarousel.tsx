"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

type AuthImageCarouselProps = {
  images: string[];
  className?: string;
};

export default function AuthImageCarousel({ images, className }: AuthImageCarouselProps) {
  return (
    <Swiper
      className={className}
      spaceBetween={0}
      slidesPerView={1}
      loop={images.length > 1}
      style={{ height: "100%", width: "100%" }}
      autoplay={
        images.length > 1
          ? {
            delay: 4000,
            disableOnInteraction: false,
          }
          : false
      }
      modules={[Autoplay]}
    >
      {images.map((src, i) => (
        <SwiperSlide key={i} className="h-full">
          <div className="flex h-full w-full items-center justify-center">
            <Image
              src={src}
              alt={`Auth slide ${i + 1}`}
              width={500}
              height={500}
              className="object-cover animate-float"
              priority={i === 0}
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
