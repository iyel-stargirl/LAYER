import { ExploreCatalog } from "@/components/product/explore-catalog"
import { SiteFooter } from "@/components/navigation/site-footer"
import { SiteHeader } from "@/components/navigation/site-header"

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <ExploreCatalog />
      <SiteFooter />
    </div>
  )
}
