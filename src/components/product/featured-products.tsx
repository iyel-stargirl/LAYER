import { featuredProducts } from "@/data/products"
import { ProductCard } from "@/components/product/product-card"

export function FeaturedProducts() {
  return (
    <section id="featured-products" className="scroll-mt-20 bg-secondary">
      <div className="layer-container py-section">
        <div className="flex flex-col justify-between gap-5 border-b border-border pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="layer-technical-label">Begin with an object</p>
            <h2 className="mt-3 text-section text-foreground">
              Explore beyond the surface.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Choose a product to open its Layer workshop. Model availability is
            shown before any 3D inspection.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
