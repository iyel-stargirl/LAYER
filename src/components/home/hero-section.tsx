import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { featuredProducts } from "@/data/products"
import { buttonVariants } from "@/components/ui/button"
import { productCategories } from "@/data/categories"

const heroProduct = featuredProducts[0]
const heroCategory = productCategories[heroProduct.categoryId]

export function HeroSection() {
  return (
    <section className="layer-container grid items-center gap-10 py-12 sm:py-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[0.86fr_1.14fr] lg:gap-14 lg:py-20">
      <div className="max-w-xl">
        <p className="layer-technical-label flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-layer-accent"
          />
          Products / made legible
        </p>
        <h1 className="mt-7 max-w-[13ch] text-display text-foreground">
          There’s more to every object.
        </h1>
        <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          Layer lets you look beyond the surface—into the materials, parts, and
          ideas that make everyday products work.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/explore"
            className={buttonVariants({
              size: "lg",
              className: "gap-2.5",
            })}
          >
            Explore the objects
            <ArrowDownRight aria-hidden="true" className="size-4" />
          </Link>
          <Link
            href="#how-it-works"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-layer-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            How Layer works
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
        <p className="layer-technical-label mt-10">
          A new perspective on the things we use.
        </p>
      </div>

      <figure className="min-w-0">
        <div className="group relative aspect-[1.16/1] overflow-hidden rounded-xl border border-border bg-secondary sm:aspect-[1.35/1] lg:aspect-[1.16/1]">
          <Image
            src={heroProduct.image.src}
            alt={heroProduct.image.alt}
            fill
            preload
            unoptimized
            sizes="(max-width: 1023px) 100vw, 56vw"
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025]"
          />
          <span className="layer-technical-label absolute left-4 top-4 rounded-full border border-foreground/10 bg-background/90 px-3 py-2 text-foreground backdrop-blur-sm sm:left-5 sm:top-5">
            Object / {heroProduct.index}
          </span>
        </div>
        <figcaption className="flex items-end justify-between gap-4 px-1 pt-4">
          <div>
            <p className="layer-technical-label">{heroCategory.name}</p>
            <p className="mt-1 text-sm font-medium text-foreground">
              {heroProduct.maker} {heroProduct.name}
            </p>
          </div>
          <Link
            href={`/workshop/${heroProduct.id}`}
            className="inline-flex shrink-0 items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Enter workshop
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Link>
        </figcaption>
      </figure>
    </section>
  )
}
