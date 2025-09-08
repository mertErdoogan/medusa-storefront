import LandingSlider from "./slider";
import Image from "next/image"
import FullBanner from "@modules/common/components/full-banner";
import { getCategoryByHandle, listCategories } from "@lib/data/categories";

export default async function Landing(props: any) {

  return (
    <div>
      <LandingSlider />
      <div className="w-full py-2 flex items-center justify-center bg-red-600">
        <span className="text-lg text-white font-medium">
          EXCLUSIVE EXCLUSIVE EXCLUSIVE EXCLUSIVE EXCLUSIVE EXCLUSIVE EXCLUSIVE
          EXCLUSIVE EXCLUSIVE EXCLUSIVE EXCLUSIVE
        </span>
      </div>
      <div className="relative w-full h-screen-header overflow-hidden">
        {/* 🎥 Arka plan video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* 🎯 Üstüne gelecek içerik */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="font-thin">NEW NOW</h1>
          <button className="mt-2 text-2xl">The beauty filter in powder</button>
        </div>
      </div>
      <div className="h-[38em] grid grid-cols-2 relative">
        <div className="relative w-full h-full">
          <Image
            src={
              "https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/6.jpg"
            }
            alt="Example Image"
            fill
            className="object-cover shadow-md"
          />
        </div>
        <div className="relative">
          <Image
            src={
              "https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/5.jpg"
            }
            alt="Example Image"
            fill
            className="object-cover shadow-md"
          />
        </div>
      </div>
      <FullBanner
        text="Online Exclusive"
        link={"/"}
        btnText="See More"
        img="https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/1.jpg"
      />
      <FullBanner
        text="Exclusive Exclusive"
        link={"/"}
        btnText="See More"
        img="https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/2.jpg"
      />
      <FullBanner
        text="Exclusive Exclusive"
        link={"/"}
        btnText="See More"
        img="https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/3.jpg"
      />
      <FullBanner
        text="Exclusive Exclusive"
        link={"/"}
        btnText="See More"
        img="https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/4.jpg"
      />
      <FullBanner
        text="Exclusive Exclusive"
        link={"/"}
        btnText="See More"
        img="https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/7.jpg"
      />
    </div>
  )
}