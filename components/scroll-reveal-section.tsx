'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { showcaseItems } from '@/lib/data'

gsap.registerPlugin(ScrollTrigger)

export function ScrollRevealSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const imagesRef = useRef<HTMLDivElement[]>([])
  const textRefs = useRef<HTMLDivElement[]>([])
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the section and create scroll-jacking effect
      const totalItems = showcaseItems.length
      
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: `+=${totalItems * 100}%`,
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const progress = self.progress
          const newIndex = Math.min(
            Math.floor(progress * totalItems),
            totalItems - 1
          )
          setActiveIndex(newIndex)

          // Update progress bar
          if (progressRef.current) {
            gsap.to(progressRef.current, {
              scaleY: progress,
              duration: 0.1,
              ease: 'none',
            })
          }

          // Animate images
          imagesRef.current.forEach((img, i) => {
            if (i === newIndex) {
              gsap.to(img, {
                opacity: 1,
                scale: 1,
                duration: 0.6,
                ease: 'power2.out',
              })
            } else if (i < newIndex) {
              gsap.to(img, {
                opacity: 0,
                scale: 1.1,
                duration: 0.6,
                ease: 'power2.out',
              })
            } else {
              gsap.to(img, {
                opacity: 0,
                scale: 0.95,
                duration: 0.6,
                ease: 'power2.out',
              })
            }
          })

          // Animate text
          textRefs.current.forEach((text, i) => {
            if (i === newIndex) {
              gsap.to(text, {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: 'power2.out',
              })
            } else {
              gsap.to(text, {
                opacity: 0,
                y: i < newIndex ? -30 : 30,
                duration: 0.5,
                ease: 'power2.out',
              })
            }
          })
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const setImageRef = (el: HTMLDivElement | null, index: number) => {
    if (el) imagesRef.current[index] = el
  }

  const setTextRef = (el: HTMLDivElement | null, index: number) => {
    if (el) textRefs.current[index] = el
  }

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full bg-background overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />

      {/* Progress indicator - left side */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-4">
        <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase -rotate-90 origin-center whitespace-nowrap mb-8">
          Scroll to explore
        </span>
        <div className="relative w-px h-32 bg-foreground/10 overflow-hidden">
          <div
            ref={progressRef}
            className="absolute top-0 left-0 w-full bg-foreground origin-top"
            style={{ transform: 'scaleY(0)' }}
          />
        </div>
        <span className="text-xs text-muted-foreground mt-4">
          {String(activeIndex + 1).padStart(2, '0')} / {String(showcaseItems.length).padStart(2, '0')}
        </span>
      </div>

      {/* Main content grid */}
      <div className="relative h-full max-w-7xl mx-auto px-6 md:px-12 flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 w-full items-center">
          {/* Text side */}
          <div className="relative h-[300px] md:h-[400px] flex items-center order-2 md:order-1">
            {showcaseItems.map((item, index) => (
              <div
                key={item.id}
                ref={(el) => setTextRef(el, index)}
                className="absolute inset-0 flex flex-col justify-center"
                style={{ opacity: index === 0 ? 1 : 0 }}
              >
                <span className="text-[120px] md:text-[200px] font-extralight text-foreground/5 absolute -left-4 md:-left-8 top-0 leading-none select-none">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="relative z-10">
                  <span className="block text-[10px] tracking-[0.5em] text-accent uppercase mb-4">
                    {item.subtitle}
                  </span>
                  <h2 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[-0.02em] text-foreground leading-none mb-6">
                    {item.name}
                  </h2>
                  <div className="flex items-center gap-8">
                    <span className="text-2xl md:text-3xl font-extralight text-foreground/80">
                      {item.price}
                    </span>
                    <div className="w-16 h-px bg-foreground/20" />
                  </div>
                  <button className="mt-8 group flex items-center gap-4 text-xs tracking-[0.3em] uppercase text-foreground/70 hover:text-foreground transition-colors">
                    <span>View Details</span>
                    <span className="w-8 h-px bg-current transition-all group-hover:w-12" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Image side */}
          <div className="relative aspect-[3/4] md:aspect-[4/5] order-1 md:order-2">
            {/* Frame decoration */}
            <div className="absolute -inset-4 border border-foreground/5" />
            <div className="absolute -inset-8 border border-foreground/5 hidden md:block" />

            {/* Images stack */}
            <div className="relative w-full h-full overflow-hidden bg-secondary">
              {showcaseItems.map((item, index) => (
                <div
                  key={item.id}
                  ref={(el) => setImageRef(el, index)}
                  className="absolute inset-0"
                  style={{ opacity: index === 0 ? 1 : 0, transform: index === 0 ? 'scale(1)' : 'scale(0.95)' }}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index === 0}
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
                </div>
              ))}
            </div>

            {/* Corner accents */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-foreground/20" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-foreground/20" />
          </div>
        </div>
      </div>

      {/* Mobile indicator dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 md:hidden">
        {showcaseItems.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              index === activeIndex ? 'bg-foreground' : 'bg-foreground/20'
            }`}
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-px h-32 bg-gradient-to-b from-transparent via-foreground/10 to-transparent hidden md:block" />
      <div className="absolute bottom-1/4 left-0 w-px h-32 bg-gradient-to-b from-transparent via-foreground/10 to-transparent hidden md:block" />
    </section>
  )
}
