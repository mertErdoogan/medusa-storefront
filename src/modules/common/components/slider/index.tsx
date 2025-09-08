"use client";

import { Options, Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css"; // Default theme
import { ChevronLeft, ChevronRight } from "lucide-react"; // ikon kütüphanesi
import { ReactNode } from "react";

export default function CustomSplide({
  children,
  options = {
    type: "loop",
    perPage: 1,
    arrows: false, // ✅ default arrowları kapatıyoruz
    pagination: false,
  },
}: {
  children: ReactNode
  options?: Options
}) {
  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <Splide options={options}><SplideSlide>
       <img
         src="https://shop.mango.com/cms-assets/v3/assets/blt351b9b24ac05a648/blta3d1858e24a202bf/689db373b5616eda3c0f8200/17074790-43-01009.jpg?imdensity=1&im=RegionOfInterestCrop,width=2048,height=878,regionOfInterest=(2332.5,1000)"
         alt="Image 1"
       />
     </SplideSlide>
     <SplideSlide>
       <img
         src="https://shop.mango.com/cms-assets/v3/assets/blt351b9b24ac05a648/blta3d1858e24a202bf/689db373b5616eda3c0f8200/17074790-43-01009.jpg?imdensity=1&im=RegionOfInterestCrop,width=2048,height=878,regionOfInterest=(2332.5,1000)"
         alt="Image 2"
       />
     </SplideSlide></Splide>

      {/* ✅ Custom Left Arrow */}
      <button
        className="absolute top-1/2 -left-6 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
        onClick={() =>
          document.querySelector<HTMLElement>(".splide__arrow--prev")?.click()
        }
      >
        <ChevronLeft className="w-6 h-6 text-gray-700" />
      </button>

      {/* ✅ Custom Right Arrow */}
      <button
        className="absolute top-1/2 -right-6 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
        onClick={() =>
          document.querySelector<HTMLElement>(".splide__arrow--next")?.click()
        }
      >
        <ChevronRight className="w-6 h-6 text-gray-700" />
      </button>
    </div>
  )
}
