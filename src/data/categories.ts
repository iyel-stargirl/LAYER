export const productCategories = {
  audio: {
    id: "audio",
    index: "01",
    name: "Personal audio",
    detail: "Shape, sound, and what sits between.",
  },
  instruments: {
    id: "instruments",
    index: "02",
    name: "Instruments",
    detail: "The interfaces that turn ideas into sound.",
  },
  wearables: {
    id: "wearables",
    index: "03",
    name: "Wearables",
    detail: "Small objects with a lot to sense.",
  },
} as const

export type ProductCategoryId = keyof typeof productCategories

export function isProductCategoryId(
  value: string
): value is ProductCategoryId {
  return Object.hasOwn(productCategories, value)
}
