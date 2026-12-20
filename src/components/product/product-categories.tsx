import Link from "next/link"
import { ArrowRight, AudioLines, Music2, Watch } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { productCategories, type ProductCategoryId } from "@/data/categories"

const categoryIcons: Record<ProductCategoryId, LucideIcon> = {
  audio: AudioLines,
  instruments: Music2,
  wearables: Watch,
}

export function ProductCategories() {
  return (
    <section id="categories" className="scroll-mt-20">
      <div className="layer-container py-section">
        <div className="max-w-2xl">
          <p className="layer-technical-label">Choose a point of view</p>
          <h2 className="mt-3 text-section text-foreground">
            Start with what you’re curious about.
          </h2>
        </div>

        <div className="mt-9 grid border-y border-border md:grid-cols-3 md:divide-x md:divide-border">
          {Object.values(productCategories).map((category) => {
            const Icon = categoryIcons[category.id]

            return (
              <Link
                key={category.id}
                href={`/explore/${category.id}`}
                className="group flex min-h-48 flex-col justify-between border-b border-border py-6 transition-colors hover:bg-secondary/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring md:border-b-0 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="layer-technical-label">
                    {category.index} / 03
                  </span>
                  <Icon
                    aria-hidden="true"
                    className="size-5 text-muted-foreground transition-colors group-hover:text-layer-accent"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-7 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-medium tracking-tight text-foreground">
                      {category.name}
                    </h3>
                    <p className="mt-1.5 max-w-56 text-sm leading-5 text-muted-foreground">
                      {category.detail}
                    </p>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="mb-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
