import React, { useRef, useState } from "react";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
  EffectCoverflow,
} from "swiper/modules";
// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
// import Swiper core and required modules
function Slide() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Number of slides (update if you change slide count)
  const slides = [{}, {}, {}, {}, {}, {}, {}];

  return (
    <div className="bg-red-300 py-4 relative ">
      {/* Custom Navigation Buttons */}
      <button
        ref={prevRef}
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 bg-white rounded-full shadow p-4 text-black font-bold hover:bg-gray-200"
        aria-label="Previous Slide">
        ⏮️
      </button>

      <button
        ref={nextRef}
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 bg-white rounded-full shadow p-4 text-black font-bold hover:bg-gray-200"
        aria-label="Next Slide">
        ⏭️
      </button>
      <Swiper
        ref={swiperRef}
        spaceBetween={50}
        slidesPerView={1}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        onSwiper={(swiper) => {
          // Connect custom navigation buttons
          if (swiper.params && swiper.params.navigation) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }
          swiperRef.current = swiper;
        }}
        loop={true}
        autoplay={true}
        modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
        navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
        pagination={false} // Disable default pagination
        // scrollbar={{ draggable: true }}
      >
        {slides.map((_, idx) => (
          <SwiperSlide key={idx}>
            <div className="flex justify-center px-10">
              <div className=" w-full h-[300px] rounded-2xl border-2"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* Custom Pagination Bullets */}
      <div className="flex justify-center gap-3 mt-6">
        {slides.map((_, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={idx}
              onClick={() => {
                if (swiperRef.current) {
                  swiperRef.current.slideToLoop(idx);
                }
              }}
              className={
                `transition-all duration-200 ` +
                (isActive
                  ? "w-8 h-8  bg-blue-600 border-2 border-blue-800"
                  : "w-4 h-4 bg-gray-400 border border-gray-500") +
                " rounded-full"
              }
              aria-label={`Go to slide ${idx + 1}`}
            />
          );
        })}
      </div>
      <br />

      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper">
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-1.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-2.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-3.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-4.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-5.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-6.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-7.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-8.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-9.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://swiperjs.com/demos/images/nature-10.jpg" />
        </SwiperSlide>
        <SwiperSlide>
            
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default Slide;
