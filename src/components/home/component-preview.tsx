import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { featuredProducts } from "@/data/products"

const instrument = featuredProducts[1]

const workshopReadiness = [
  {
    category: "3D model",
    detail: "Not available",
  },
  {
    category: "Component map",
    detail: "Not verified",
  },
  {
    category: "Product reference",
    detail: "Manufacturer source available",
  },
]

export function ComponentPreview() {
  return (
    <section className="layer-container py-section">
      <div className="grid overflow-hidden rounded-2xl border border-border bg-secondary lg:grid-cols-[1.08fr_0.92fr]">
        <figure className="relative min-h-72 overflow-hidden bg-background sm:min-h-[28rem]">
          <Image
            src={instrument.image.src}
            alt={instrument.image.alt}
            fill
            unoptimized
            sizes="(max-width: 1023px) 100vw, 55vw"
            className="object-cover"
            style={{ objectPosition: instrument.image.position ?? "center" }}
          />
          <figcaption className="layer-technical-label absolute bottom-4 left-4 rounded-full border border-border/70 bg-background/90 px-3 py-2 text-foreground backdrop-blur-sm sm:bottom-5 sm:left-5">
            Product reference / {instrument.index}
          </figcaption>
        </figure>

        <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
          <Badge variant="outline" className="w-fit">
            Workshop readiness
          </Badge>
          <h2 className="mt-6 max-w-md text-section text-foreground">
            A product is a collection of decisions.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">
            Component views in Layer should be grounded in verified product
            documentation and model geometry. This product is currently shown
            as a reference only; its 3D model and component map are not yet
            available.
          </p>

          <dl className="mt-7 divide-y divide-border border-y border-border">
            {workshopReadiness.map((note) => (
              <div
                key={note.category}
                className="grid gap-1.5 py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-4"
              >
                <dt className="layer-technical-label">{note.category}</dt>
                <dd className="text-sm font-medium text-foreground">
                  {note.detail}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href={`/workshop/${instrument.id}`}
            className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-layer-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Open product workshop
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
