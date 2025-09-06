"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function HeroSlider() {
  return (
    <section className="w-full h-[90vh]">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="w-full h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="w-full h-[90vh] bg-cover bg-center flex items-center justify-center text-white"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581579186987-2d24885d6d39')" }}>
            <div className="bg-black/50 p-6 rounded-xl text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-[#A2873B]">
                Together for a Greener Future
              </h2>
              <p className="mt-4 text-lg max-w-2xl">
                Recycling plastic bottles to protect our planet.
              </p>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="w-full h-[90vh] bg-cover bg-center flex items-center justify-center text-white"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503256207526-0d5a3a6a7f80')" }}>
            <div className="bg-black/50 p-6 rounded-xl text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-[#A2873B]">
                Recycling for Tomorrow
              </h2>
              <p className="mt-4 text-lg max-w-2xl">
                Giving plastic bottles a second life through innovation.
              </p>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="w-full h-[90vh] bg-cover bg-center flex items-center justify-center text-white"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')" }}>
            <div className="bg-black/50 p-6 rounded-xl text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-[#A2873B]">
                Clean Earth, Green Future
              </h2>
              <p className="mt-4 text-lg max-w-2xl">
                Join hands with Al Maroof Recycle for sustainability.
              </p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
