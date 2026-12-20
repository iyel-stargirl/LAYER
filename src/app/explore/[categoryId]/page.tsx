import { notFound } from "next/navigation"
import { SiteFooter } from "@/components/navigation/site-footer"
import { SiteHeader } from "@/components/navigation/site-header"
import { ExploreCatalog } from "@/components/product/explore-catalog"
import { isProductCategoryId, productCategories } from "@/data/categories"

export function generateStaticParams() {
  return Object.keys(productCategories).map((categoryId) => ({ categoryId }))
}

export default async function ExploreCategoryPage({
  params,
}: {
  params: Promise<{ categoryId: string }>
}) {
  const { categoryId } = await params

  if (!isProductCategoryId(categoryId)) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <ExploreCatalog categoryId={categoryId} />
      <SiteFooter />
    </div>
  )
}
