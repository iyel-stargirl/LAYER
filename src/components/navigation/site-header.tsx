import Link from "next/link"
import { ArrowRight, Menu } from "lucide-react"
import { LayerWordmark } from "@/components/ui/wordmark"
import { buttonVariants } from "@/components/ui/button"

const navigationLinks = [
  { label: "Discover", href: "/explore" },
  { label: "Categories", href: "/explore#categories" },
  { label: "How it works", href: "/#how-it-works" },
]

function NavigationLinks() {
  return navigationLinks.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      className="layer-nav-link text-sm"
    >
      {link.label}
    </Link>
  ))
}

export function SiteHeader() {
  return (
    <header className="relative z-20 border-b border-border/70 bg-background">
      <div className="layer-container flex h-[4.5rem] items-center justify-between gap-5">
        <Link href="/" aria-label="Layer home" className="shrink-0">
          <LayerWordmark />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <NavigationLinks />
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/explore"
            className={buttonVariants({
              size: "sm",
              className: "hidden sm:inline-flex",
            })}
          >
            Explore objects
            <ArrowRight aria-hidden="true" />
          </Link>

          <details className="group relative md:hidden">
            <summary
              aria-label="Open site navigation"
              className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden"
            >
              <Menu aria-hidden="true" className="size-[18px]" />
            </summary>
            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-[calc(100%+0.75rem)] flex min-w-52 flex-col gap-1 rounded-xl border border-border bg-background p-2 shadow-layer-panel"
            >
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="layer-nav-link rounded-lg px-3 py-2.5 text-sm hover:bg-secondary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
