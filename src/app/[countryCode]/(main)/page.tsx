import { Metadata } from "next"
import FeaturedProducts from "@modules/home/components/featured-products"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
import Banner from "@modules/home/components/banner"
import HomeCategories from "@modules/home/components/categories"
import { listCategories } from "@lib/data/categories"

export const metadata: Metadata = {
  title: "Medusa Next.js Starter Template",
  description:
    "A performant frontend ecommerce starter template with Next.js 15 and Medusa.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params
  const product_categories = await listCategories();

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })
  
  if (!collections || !region) {
    return null
  }

  return (
    <>
      <HomeCategories product_categories={product_categories} countryCode={countryCode} />
    </>
  )
}
