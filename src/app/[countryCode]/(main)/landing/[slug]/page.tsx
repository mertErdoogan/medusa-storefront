import { getCategoryByHandle, listCategories } from "@lib/data/categories";
import Landing from "@modules/landing";
import { SortOptions } from "@modules/store/components/refinement-list/sort-products";

type Props = {
  params: Promise<{ slug: string; countryCode: string }>
  searchParams: Promise<{
    sortBy?: SortOptions
    page?: string
  }>
}

export default async function LandingPage(props: Props) {
  const { slug } = await props.params;
  const productCategory = await getCategoryByHandle([slug])
  console.log(productCategory , ": LOG MESSAGES")
    return (
      <div>
        <Landing />
      </div>
    )
}