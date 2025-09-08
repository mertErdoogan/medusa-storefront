import Image from "next/image"
import Link from "next/link"

type FullBannerProps = {
  text: string
  img: string
  btnText: string
  link: string
  imgAlt?: string
}

export default function FullBanner({
  text,
  btnText,
  link,
  imgAlt,
  img,
}: FullBannerProps) {
  return (
    <div className="relative h-screen w-full">
      <picture>
        <Image
          src={img}
          alt={imgAlt || text}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover rounded-lg shadow-md"
        />
      </picture>
      <div className="bg-black/20 w-full h-full absolute top-0 left-0 z-10"></div>
      <div className="relative h-full bottom-0 w-full">
        <div className="relative w-full h-2/4 top-2/4">
          <div className="sticky pb-6 z-20 space-y-3 top-0 text-white text-center">
            <span className="text-2xl">{text}</span>
            <span className="block">
              Introducing the new bag and the season’s defining styles
            </span>
            <Link className="block mt-2 font-thin underline" href={link}>
              {btnText}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
