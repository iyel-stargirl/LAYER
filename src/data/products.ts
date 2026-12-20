import type { ProductCategoryId } from "@/data/categories"

export interface FeaturedProduct {
  id: string
  index: string
  categoryId: ProductCategoryId
  name: string
  maker: string
  description: string
  image: {
    src: string
    alt: string
    position?: string
  }
  sourceUrl: string
  surface: "light" | "neutral" | "dark"
}

export const featuredProducts: FeaturedProduct[] = [
  {
    id: "nothing-headphone-1",
    index: "001",
    categoryId: "audio",
    name: "Headphone (1)",
    maker: "Nothing",
    description: "A considered form for everyday listening.",
    image: {
      src: "https://cdn.sanity.io/images/gtd4w1cq/production/e46a5dce8b323b3601995bb54dc8d818cab0b7bf-4096x2305.jpg?auto=format&w=1600",
      alt: "Nothing Headphone (1) over-ear headphones shown against a pale studio background.",
    },
    sourceUrl: "https://nothing.tech/products/headphone-1",
    surface: "neutral",
  },
  {
    id: "teenage-engineering-op-1-field",
    index: "002",
    categoryId: "instruments",
    name: "OP–1 field",
    maker: "Teenage Engineering",
    description: "A portable instrument shaped around play.",
    image: {
      src: "https://assets.teenage.engineering/_img/6294d419c14df3000431f0c8_original.jpeg",
      alt: "Teenage Engineering OP–1 field portable synthesizer photographed from above.",
      position: "center 78%",
    },
    sourceUrl: "https://teenage.engineering/products/op-1",
    surface: "light",
  },
  {
    id: "apple-watch-series-12",
    index: "003",
    categoryId: "wearables",
    name: "Apple Watch Series 12",
    maker: "Apple",
    description: "A small interface, built around the body.",
    image: {
      src: "https://www.apple.com/v/apple-watch-series-12/b/images/overview/media-hero/hero_static__ez4ez8lfb9oy_xlarge.avif",
      alt: "Apple Watch Series 12 shown close-up against a black background.",
    },
    sourceUrl: "https://www.apple.com/apple-watch-series-12/",
    surface: "dark",
  },
]
