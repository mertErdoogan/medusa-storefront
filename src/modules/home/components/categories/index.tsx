import { StoreProductCategory } from "@medusajs/types";
import Link from "next/link"

const dummy = [
  {
    id: 1,
    title: "Men",
    desc: "Men Category Desccription",
    slug: "men",
    href: `http://localhost:3000/app/categories/men`,
    image:
      "https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/men-cat.jpg",
  },
  {
    id: 2,
    title: "Women",
    desc: "Women Category Desccription",
    slug: "women",
    href: `http://localhost:3000/app/categories/women`,
    image:
      "https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/women-cat.jpg",
  },
  {
    id: 3,
    title: "Kid",
    desc: "Kid Category Desccription",
    slug: "kid",
    href: `http://localhost:3000/app/categories/kid`,
    image:
      "https://store-medusa-bucket.s3.eu-north-1.amazonaws.com/kid-cat.jpg",
  },
]

export default function HomeCategories({
  countryCode,
  product_categories,
}: {
  countryCode: string
  product_categories: StoreProductCategory[]
}) {
  console.log(product_categories, ': FFFFFFF');
  return (
    <div className="h-screen w-screen grid grid-cols-3">
      {dummy.map(({ id, title, slug, image }) => (
        <Link
          href={`/${countryCode}/landing/${slug}`}
          key={id}
          className="relative overflow-hidden w-full h-full cursor-pointer"
        >
          <div
            className="h-full w-full block bg-center bg-no-repeat bg-cover transition-all hover:scale-110"
            style={{ backgroundImage: `url(${image})` }}
            key={id}
          ></div>
          <div className="shadow absolute px-2 py-0.5 bg-red-500 top-3/4 left-2/4 -translate-x-2/4 -translate-y-2/4">
            <span className="text-white text-2xl font-semibold">{title}</span>
          </div>
        </Link>
      ))}
    </div>
  )
}
