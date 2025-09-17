"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, EffectCoverflow } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const roomData = [
  {
    id: 1,
    img: '/image/studio-lite/studio_lite_7.jpg',
    title: 'Studio Lite',
  },
  {
    id: 2,
    img: '/image/studio-lite/studio_lite_2.jpg',
    title: 'Studio Lite',
  },
  {
    id: 3,
    img: '/image/studio-prime/studio_prime_5.jpg',
    title: 'Studio Prime',
  },
  {
    id: 4,
    img: '/image/studio-prime/studio_prime_4.jpg',
    title: 'Studio Prime',
  },
  {
    id: 5,
    img: '/image/dual-suite/dual_suite_1.jpg',
    title: 'Dual Suite',
  },
  {
    id: 6,
    img: '/image/dual-suite/dual_suite_4.jpg',
    title: 'Dual Suite',
  },
  {
    id: 7,
    img: '/image/facilities/bathroom.jpg',
    title: 'Bathroom',
  },
  {
    id: 8,
    img: '/image/facilities/parking-space.png',
    title: 'Parking Space',
  },
  {
    id: 9,
    img: '/image/facilities/security.jpg',
    title: 'Security',
  },
]

export default function Rooms() {
  return (
    <div className="flex flex-col my-6 md:my-12 px-5">
      <h1 className="text-xl md:text-3xl font-bold text-center text-SOULsage">
            Our Spaces
        
          <div className="flex justify-center items-center my-3">
            <span className="w-32 md:w-44 h-1 bg-SOULsage rounded-full"></span>
          </div>
      </h1>

      <Swiper
        effect="coverflow"
        grabCursor
        centeredSlides={true}
        loop={true}
        slidesPerView={1}
        coverflowEffect={{ 
          rotate: 0,
          stretch: 0,
          depth: 150,
          modifier: 2,
          slideShadows: true,
        }}
        pagination= {{ clickable: true }}
        modules={[EffectCoverflow, Pagination]}
        className="w-[90%] md:w-[80%] max-w-4xl"
      >

        {roomData.map((room) => (
          <SwiperSlide
            key={room.id}
            className="items-center"
          >
            <img 
              src={room.img}
              alt={room.title}
              className="rounded-2xl shadow-lg w-full h-1/2 md:h-[400px] object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}