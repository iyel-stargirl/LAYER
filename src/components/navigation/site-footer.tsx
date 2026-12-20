import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { LayerWordmark } from "@/components/ui/wordmark"

const footerLinks = [
  { label: "Discover", href: "/explore" },
  { label: "Categories", href: "/explore#categories" },
  { label: "How it works", href: "/#how-it-works" },
]

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="layer-container py-12 md:py-16">
        <div className="flex flex-col justify-between gap-10 border-b border-background/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-md">
            <LayerWordmark className="text-background" />
            <p className="mt-4 max-w-sm text-sm leading-6 text-background/65">
              A clearer view of the objects around us—and the thinking inside
              them.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-7 gap-y-3"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-background/70 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-layer-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-5 text-xs text-background/50 sm:flex-row sm:items-center sm:justify-between">
          <p>Layer / Objects, understood.</p>
          <a
            href="#main-content"
            className="inline-flex w-fit items-center gap-1.5 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-layer-accent"
          >
            Back to top
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
