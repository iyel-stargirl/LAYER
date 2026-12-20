import Link from "next/link"
import { ProductCard } from "@/components/product/product-card"
import {
  productCategories,
  type ProductCategoryId,
} from "@/data/categories"
import { featuredProducts } from "@/data/products"

export function ExploreCatalog({
  categoryId,
}: {
  categoryId?: ProductCategoryId
}) {
  const activeCategory = categoryId
    ? productCategories[categoryId]
    : undefined
  const products = activeCategory
    ? featuredProducts.filter((product) => product.categoryId === categoryId)
    : featuredProducts

  return (
    <main id="main-content" className="layer-container min-h-[65vh] py-section">
      <header className="max-w-2xl">
        <p className="layer-technical-label">Layer / Explore</p>
        <h1 className="mt-3 text-display text-foreground">
          {activeCategory?.name ?? "Explore products"}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
          Discover physical technologies, then enter a Layer workshop to see
          what is documented and available to explore.
        </p>
      </header>

      <nav
        id="categories"
        aria-label="Product categories"
        className="mt-10 flex flex-wrap gap-2 border-y border-border py-4"
      >
        <Link
          href="/explore"
          aria-current={activeCategory ? undefined : "page"}
          className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-secondary aria-[current=page]:border-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background"
        >
          All products
        </Link>
        {Object.values(productCategories).map((category) => (
          <Link
            key={category.id}
            href={`/explore/${category.id}`}
            aria-current={category.id === categoryId ? "page" : undefined}
            className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-secondary aria-[current=page]:border-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background"
          >
            {category.name}
          </Link>
        ))}
      </nav>

      <div className="mt-8 flex items-end justify-between gap-4">
        <h2 className="text-section text-foreground">
          {activeCategory ? `${activeCategory.name} products` : "The collection"}
        </h2>
        <p className="layer-technical-label">
          {String(products.length).padStart(2, "0")} / PRODUCTS
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  )
}
