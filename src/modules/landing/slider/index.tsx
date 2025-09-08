"use client"
import { Splide, SplideSlide } from '@splidejs/react-splide';
import "@splidejs/react-splide/css"; // Default tema

export default function LandingSlider() {
 return (
   <Splide aria-label="My Favorite Images" className="max-h-screen">
     <SplideSlide>
       <img
         src="https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/pexels-automnenoble-1008206.jpg"
         alt="Image 1"
       />
     </SplideSlide>
     <SplideSlide>
       <img
         src="https://shop.mango.com/cms-assets/v3/assets/blt351b9b24ac05a648/blta3d1858e24a202bf/689db373b5616eda3c0f8200/17074790-43-01009.jpg?imdensity=1&im=RegionOfInterestCrop,width=2048,height=878,regionOfInterest=(2332.5,1000)"
         alt="Image 2"
       />
     </SplideSlide>
   </Splide>
 )
}