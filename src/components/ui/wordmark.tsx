import { cn } from "@/lib/utils"

interface LayerWordmarkProps {
  className?: string
}

function LayerWordmark({ className }: LayerWordmarkProps) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-sans text-[1.35rem] leading-none font-semibold tracking-[-0.075em] text-foreground",
        className,
      )}
    >
      layer
    </span>
  )
}

export { LayerWordmark }
