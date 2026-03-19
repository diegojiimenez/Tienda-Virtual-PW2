'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import type { Product } from '@/lib/data'
import { cn } from '@/lib/utils'

interface ProductModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)

  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    if (product) {
      setSelectedColor(0)
      setSelectedSize(null)
      setQuantity(1)
      setImageLoaded(false)
    }
  }, [product])

  useEffect(() => {
    if (isOpen && modalRef.current && contentRef.current) {
      // Prevent body scroll
      document.body.style.overflow = 'hidden'

      // Animate in
      const tl = gsap.timeline()

      tl.fromTo(
        modalRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      )
        .fromTo(
          contentRef.current,
          { opacity: 0, scale: 0.95, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'power3.out' },
          '-=0.1'
        )
        .fromTo(
          imageRef.current,
          { opacity: 0, x: -40 },
          { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          detailsRef.current,
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.5'
        )

      return () => {
        document.body.style.overflow = ''
      }
    }
  }, [isOpen])

  const handleClose = () => {
    if (modalRef.current && contentRef.current) {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = ''
          onClose()
        },
      })

      tl.to(contentRef.current, {
        opacity: 0,
        scale: 0.95,
        y: 20,
        duration: 0.3,
        ease: 'power2.in',
      }).to(
        modalRef.current,
        { opacity: 0, duration: 0.2, ease: 'power2.in' },
        '-=0.1'
      )
    }
  }

  if (!isOpen || !product) return null

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      style={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/95 backdrop-blur-md"
        onClick={handleClose}
      />

      {/* Modal Content */}
      <div
        ref={contentRef}
        className="relative w-full max-w-6xl max-h-[90vh] overflow-hidden bg-background border border-foreground/10"
        style={{ opacity: 0 }}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 w-12 h-12 flex items-center justify-center border border-foreground/10 hover:border-foreground/30 hover:bg-foreground/5 transition-all duration-300 group"
        >
          <X className="w-5 h-5 text-foreground/50 group-hover:text-foreground transition-colors" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Section */}
          <div ref={imageRef} className="relative aspect-square md:aspect-auto md:h-[80vh] bg-secondary overflow-hidden">
            {/* Loading skeleton */}
            <div
              className={cn(
                'absolute inset-0 bg-secondary animate-pulse transition-opacity duration-500',
                imageLoaded ? 'opacity-0' : 'opacity-100'
              )}
            />
            
            <Image
              src={product.image}
              alt={product.name}
              fill
              className={cn(
                'object-cover transition-all duration-700',
                imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              )}
              sizes="(max-width: 768px) 100vw, 50vw"
              onLoad={() => setImageLoaded(true)}
              priority
            />

            {/* Image overlay effects */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />

            {/* Floating price tag */}
            <div className="absolute top-8 left-8 bg-background/90 backdrop-blur-sm px-6 py-3 border border-foreground/10">
              <span className="text-3xl font-extralight tracking-tight">${product.price}</span>
            </div>

            {/* Status badge */}
            <div className="absolute bottom-8 left-8">
              <span className={cn(
                "px-4 py-2 text-[10px] tracking-[0.3em] uppercase",
                product.status === 'active'
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground"
              )}>
                {product.status === 'active' ? 'Available' : 'Sold Out'}
              </span>
            </div>
          </div>

          {/* Details Section */}
          <div ref={detailsRef} className="relative p-8 md:p-12 flex flex-col justify-between bg-background overflow-y-auto max-h-[50vh] md:max-h-[80vh]">
            {/* Header */}
            <div>
              <span className="text-[10px] tracking-[0.5em] text-muted-foreground uppercase">
                {product.category}
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-extralight tracking-tight text-foreground">
                {product.name}
              </h2>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-foreground/10 my-8" />

              {/* Color Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                    Color
                  </span>
                  <span className="text-xs text-foreground/70">
                    {product.colors[selectedColor]?.name}
                  </span>
                </div>
                <div className="flex gap-3">
                  {product.colors.map((color, index) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(index)}
                      className={cn(
                        'relative w-10 h-10 rounded-full border-2 transition-all duration-300',
                        selectedColor === index
                          ? 'border-foreground scale-110'
                          : 'border-transparent hover:scale-105'
                      )}
                      title={color.name}
                    >
                      <span
                        className="absolute inset-1 rounded-full"
                        style={{ backgroundColor: color.hex }}
                      />
                      {selectedColor === index && (
                        <span className="absolute inset-0 rounded-full ring-2 ring-foreground/20 ring-offset-2 ring-offset-background" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                    Size
                  </span>
                  <button className="text-[10px] tracking-wider text-foreground/50 hover:text-foreground underline transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'min-w-[48px] h-12 px-4 text-sm tracking-wider border transition-all duration-300',
                        selectedSize === size
                          ? 'bg-foreground text-background border-foreground'
                          : 'bg-transparent text-foreground/70 border-foreground/20 hover:border-foreground/50'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <span className="block text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-4">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-foreground/20">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-foreground/50 hover:text-foreground hover:bg-foreground/5 transition-all"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-16 h-12 flex items-center justify-center text-lg font-light border-x border-foreground/20">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-foreground/50 hover:text-foreground hover:bg-foreground/5 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Add to Cart Section */}
            <div className="space-y-4 pt-4 border-t border-foreground/10">
              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="text-2xl font-extralight tracking-tight">
                  ${(product.price * quantity).toLocaleString()}
                </span>
              </div>

              {/* Add to Cart Button */}
              <button
                className={cn(
                  'group relative w-full h-14 overflow-hidden',
                  product.status === 'active'
                    ? 'bg-foreground text-background hover:bg-foreground/90'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                )}
                disabled={product.status !== 'active' || !selectedSize}
              >
                <span className="relative z-10 flex items-center justify-center gap-3 text-[11px] tracking-[0.3em] uppercase">
                  <ShoppingBag className="w-4 h-4" />
                  {!selectedSize ? 'Select a Size' : 'Add to Cart'}
                </span>
                {product.status === 'active' && selectedSize && (
                  <span className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                )}
              </button>

              {/* Secondary actions */}
              <div className="flex gap-2">
                <button className="flex-1 h-12 border border-foreground/10 text-[10px] tracking-[0.2em] uppercase text-foreground/50 hover:text-foreground hover:border-foreground/30 transition-all">
                  Add to Wishlist
                </button>
                <button className="flex-1 h-12 border border-foreground/10 text-[10px] tracking-[0.2em] uppercase text-foreground/50 hover:text-foreground hover:border-foreground/30 transition-all">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 w-px h-8 bg-gradient-to-b from-foreground/20 to-transparent hidden md:block" />
        <div className="absolute bottom-0 left-1/2 w-px h-8 bg-gradient-to-t from-foreground/20 to-transparent hidden md:block" />
      </div>
    </div>
  )
}
