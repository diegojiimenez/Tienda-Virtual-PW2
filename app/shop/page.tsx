import { Navigation } from '@/components/navigation'
import { ProductGrid } from '@/components/product-grid'
import { Footer } from '@/components/footer'

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-24">
        <ProductGrid />
      </div>
      <Footer />
    </main>
  )
}
