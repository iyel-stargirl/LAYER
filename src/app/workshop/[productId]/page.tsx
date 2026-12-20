import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { SiteFooter } from "@/components/navigation/site-footer"
import { SiteHeader } from "@/components/navigation/site-header"
import { productCategories } from "@/data/categories"
import { featuredProducts } from "@/data/products"

export function generateStaticParams() {
  return featuredProducts.map(({ id }) => ({ productId: id }))
}

export default async function WorkshopPage({
  params,
}: {
  params: Promise<{ productId: string }>
}) {
  const { productId } = await params
  const product = featuredProducts.find((item) => item.id === productId)

  if (!product) {
    notFound()
  }

  const category = productCategories[product.categoryId]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="layer-container py-8 sm:py-12">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to Explore
        </Link>

        <div className="mt-8 border-b border-border pb-6 sm:mt-10 sm:flex sm:items-end sm:justify-between sm:gap-8">
          <div>
            <p className="layer-technical-label">
              Workshop / {product.index} · {category.name}
            </p>
            <h1 className="mt-3 text-section text-foreground sm:text-display">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {product.maker}
            </p>
          </div>
          <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-2 text-xs text-muted-foreground sm:mt-0">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-muted-foreground"
            />
            3D model / not available
          </p>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.7fr)]">
          <figure className="overflow-hidden rounded-xl border border-border bg-secondary">
            <div className="relative aspect-[1.25/1] min-h-64 sm:aspect-[1.55/1]">
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                unoptimized
                sizes="(max-width: 1023px) 100vw, 65vw"
                className="object-cover"
                style={{
                  objectPosition: product.image.position ?? "center",
                }}
              />
            </div>
            <figcaption className="border-t border-border px-4 py-3 layer-technical-label">
              Product reference image / not an interactive model
            </figcaption>
          </figure>

          <aside className="flex flex-col rounded-xl border border-border bg-secondary p-5 sm:p-6">
            <p className="layer-technical-label">Workshop status</p>
            <h2 className="mt-4 text-xl font-medium tracking-tight">
              Model preparation in progress
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Layer does not yet include a verified, licensed 3D model for this
              product. The image is for reference only; rotation, component
              selection, and internal views are not available.
            </p>
            <div className="mt-6 border-y border-border py-4">
              <p className="layer-technical-label">What is available</p>
              <p className="mt-2 text-sm font-medium">
                Product identity and official reference
              </p>
            </div>
            <a
              href={product.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-sm font-medium text-foreground transition-colors hover:text-layer-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Official product reference
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
