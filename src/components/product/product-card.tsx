import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { productCategories } from "@/data/categories"
import type { FeaturedProduct } from "@/data/products"

const imageSurfaces = {
  light: "bg-background",
  neutral: "bg-secondary",
  dark: "bg-neutral-950",
}

export function ProductCard({ product }: { product: FeaturedProduct }) {
  const category = productCategories[product.categoryId]

  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-border bg-background">
      <Link
        href={`/workshop/${product.id}`}
        className="block h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
      >
        <div
          className={`relative aspect-[1.2/1] overflow-hidden ${imageSurfaces[product.surface]}`}
        >
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            unoptimized
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.025]"
            style={{ objectPosition: product.image.position ?? "center" }}
          />
          <span className="layer-technical-label absolute left-4 top-4 rounded-full border border-border/70 bg-background/90 px-3 py-2 text-foreground backdrop-blur-sm">
            Product / {product.index}
          </span>
        </div>

        <div className="flex min-h-44 flex-col justify-between gap-5 p-5 sm:p-6">
          <div>
            <p className="layer-technical-label">{category.name}</p>
            <h3 className="mt-2 text-xl font-medium tracking-tight text-foreground">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {product.maker} <span aria-hidden="true">·</span>{" "}
              {product.description}
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-layer-accent">
            Enter workshop
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>
    </article>
  )
}
