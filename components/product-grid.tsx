'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ProductCard } from './product-card'
import { ProductModal } from './product-modal'
import { products, type Product } from '@/lib/data'

gsap.registerPlugin(ScrollTrigger)

export function ProductGrid() {
  const gridRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setTimeout(() => setSelectedProduct(null), 300)
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
          },
        }
      )

      // Stagger product cards
      const cards = gridRef.current?.querySelectorAll('article')
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 75%',
            },
          }
        )
      }
    }, gridRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section className="min-h-screen bg-background py-32 px-6 md:px-12">
        {/* Header */}
        <div ref={headerRef} className="max-w-7xl mx-auto mb-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <span className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase mb-4 block">
                All Products
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-[-0.02em] text-foreground">
                Shop
              </h1>
            </div>
            
            {/* Filter Tags */}
            <div className="flex flex-wrap gap-3">
              {['All', 'Tops', 'Bottoms', 'Outerwear'].map((filter) => (
                <button
                  key={filter}
                  className="px-4 py-2 text-[10px] tracking-[0.2em] uppercase border border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground transition-all duration-300 first:bg-foreground first:text-background first:border-foreground"
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Asymmetrical Masonry Grid */}
        <div
          ref={gridRef}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-4 auto-rows-auto"
        >
          {products.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index} 
              onQuickView={handleQuickView}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="max-w-7xl mx-auto mt-20 flex justify-center">
          <button className="group relative px-12 py-4 text-xs tracking-[0.3em] uppercase text-foreground border border-border hover:border-muted-foreground transition-colors duration-300">
            <span className="relative z-10">Load More</span>
            <span className="absolute inset-0 bg-foreground scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500" />
            <span className="absolute inset-0 flex items-center justify-center text-xs tracking-[0.3em] uppercase text-background opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              Load More
            </span>
          </button>
        </div>
      </section>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  )
}
