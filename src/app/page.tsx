import { ComponentPreview } from "@/components/home/component-preview"
import { HeroSection } from "@/components/home/hero-section"
import { HowItWorks } from "@/components/home/how-it-works"
import { SiteFooter } from "@/components/navigation/site-footer"
import { SiteHeader } from "@/components/navigation/site-header"
import { FeaturedProducts } from "@/components/product/featured-products"
import { ProductCategories } from "@/components/product/product-categories"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <FeaturedProducts />
        <ProductCategories />
        <HowItWorks />
        <ComponentPreview />
      </main>
      <SiteFooter />
    </div>
  );
}
