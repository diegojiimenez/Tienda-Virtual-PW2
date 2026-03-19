'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { Product } from '@/lib/data'

interface ProductCardProps {
  product: Product
  index: number
  onQuickView: (product: Product) => void
}

export function ProductCard({ product, index, onQuickView }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <article
      className={cn(
        "group relative",
        // Asymmetrical grid positioning
        index % 5 === 0 && "md:col-span-2 md:row-span-2",
        index % 7 === 3 && "md:col-span-2"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        {/* Primary Image */}
        <div
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out",
            isHovered ? "scale-105 opacity-0" : "scale-100 opacity-100"
          )}
          style={{ backgroundImage: `url(${product.image})` }}
        />
        
        {/* Secondary Image (on hover) */}
        <div
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out",
            isHovered ? "scale-100 opacity-100" : "scale-110 opacity-0"
          )}
          style={{ backgroundImage: `url(${product.imageAlt})` }}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-background/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Status Badge */}
        <div className="absolute top-4 left-4">
          <span
            className={cn(
              "inline-flex items-center px-3 py-1 text-[10px] tracking-[0.2em] uppercase",
              product.status === 'active'
                ? "bg-foreground/10 text-foreground backdrop-blur-sm"
                : "bg-muted/50 text-muted-foreground backdrop-blur-sm"
            )}
          >
            {product.status === 'active' ? 'In Stock' : 'Sold Out'}
          </span>
        </div>

        {/* Quick View Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <button 
            onClick={() => onQuickView(product)}
            className="px-6 py-3 text-[10px] tracking-[0.3em] uppercase bg-background/90 text-foreground backdrop-blur-sm hover:bg-foreground hover:text-background transition-colors duration-300"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 space-y-1">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-sm font-light tracking-wide text-foreground group-hover:text-muted-foreground transition-colors duration-300">
            {product.name}
          </h3>
          <span className="text-sm font-light tracking-wider text-muted-foreground">
            ${product.price}
          </span>
        </div>
        <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          {product.category}
        </p>
      </div>
    </article>
  )
}
