'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

export function FeaturedSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(
        titleRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Cards stagger reveal
      const cards = cardsRef.current?.children
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const categories = [
    {
      title: 'OUTERWEAR',
      description: 'Architectural silhouettes',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
    },
    {
      title: 'ESSENTIALS',
      description: 'Refined basics',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    },
    {
      title: 'ACCESSORIES',
      description: 'Statement pieces',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-background py-32 px-6 md:px-12"
    >
      {/* Section Title */}
      <div className="max-w-7xl mx-auto mb-20">
        <h2
          ref={titleRef}
          className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[-0.02em] text-foreground"
        >
          <span className="block">Featured</span>
          <span className="block text-muted-foreground">Collections</span>
        </h2>
      </div>

      {/* Category Cards */}
      <div
        ref={cardsRef}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4"
      >
        {categories.map((category, index) => (
          <Link
            key={category.title}
            href="/shop"
            className="group relative aspect-[3/4] overflow-hidden bg-secondary"
          >
            {/* Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ backgroundImage: `url(${category.image})` }}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-background/40 transition-opacity duration-500 group-hover:bg-background/20" />
            
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                {category.description}
              </span>
              <h3 className="text-2xl md:text-3xl font-light tracking-[0.1em] text-foreground">
                {category.title}
              </h3>
            </div>

            {/* Index number */}
            <span className="absolute top-6 right-6 text-xs tracking-widest text-muted-foreground">
              0{index + 1}
            </span>
          </Link>
        ))}
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto mt-20 flex justify-center">
        <Link
          href="/shop"
          className="group relative px-12 py-4 text-xs tracking-[0.3em] uppercase text-foreground border border-border hover:border-muted-foreground transition-colors duration-300"
        >
          <span className="relative z-10">View All Products</span>
          <span className="absolute inset-0 bg-foreground scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
          <span className="absolute inset-0 flex items-center justify-center text-xs tracking-[0.3em] uppercase text-background opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            View All Products
          </span>
        </Link>
      </div>
    </section>
  )
}
