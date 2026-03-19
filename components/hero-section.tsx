'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollTextRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial dramatic zoom-out reveal on the background
      gsap.fromTo(
        imageRef.current,
        { scale: 1.5 },
        { scale: 1, duration: 2.5, ease: 'power3.out' }
      )

      // Overlay fade
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0.9 },
        { opacity: 0.6, duration: 2, ease: 'power2.out' }
      )

      // Title reveal with dramatic stagger
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.5 })

      tl.fromTo(
        '.hero-title-line',
        { y: 150, opacity: 0, rotateX: 45 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.4, stagger: 0.2 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          '-=0.8'
        )
        .fromTo(
          scrollTextRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.4'
        )

      // Dramatic scroll zoom effect on background
      gsap.to(imageRef.current, {
        scale: 1.3,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      })

      // Overlay darkens on scroll
      gsap.to(overlayRef.current, {
        opacity: 0.85,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Title parallax and fade
      gsap.to('.hero-title-line', {
        y: -80,
        opacity: 0.3,
        stagger: 0.05,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '80% top',
          scrub: 1,
        },
      })

      // Subtitle parallax
      gsap.to(subtitleRef.current, {
        y: -40,
        opacity: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '50% top',
          scrub: 1,
        },
      })

      // Scroll indicator fade
      gsap.to(scrollTextRef.current, {
        opacity: 0,
        y: -20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: '5% top',
          end: '15% top',
          scrub: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Full-screen background image with zoom */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt="Fashion editorial"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Dark overlay with gradient */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background"
      />

      {/* Grain texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')]" />

      {/* Main Title - Brutalist Typography */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6" style={{ perspective: '1000px' }}>
        <h1
          ref={titleRef}
          className="text-center overflow-hidden"
        >
          <span className="hero-title-line block text-[14vw] md:text-[12vw] lg:text-[10vw] font-extralight tracking-[-0.03em] leading-[0.85] text-foreground drop-shadow-2xl">
            DEFYING
          </span>
          <span className="hero-title-line block text-[14vw] md:text-[12vw] lg:text-[10vw] font-extralight tracking-[-0.03em] leading-[0.85] text-foreground drop-shadow-2xl">
            CONVENTION
          </span>
        </h1>
        
        <p
          ref={subtitleRef}
          className="mt-10 md:mt-14 text-xs md:text-sm tracking-[0.4em] text-foreground/80 uppercase font-light"
        >
          {'SS26 Collection Now Available'}
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollTextRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] tracking-[0.5em] text-foreground/60 uppercase font-light">
          Scroll to Explore
        </span>
        <div className="relative w-px h-14 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/50 to-transparent animate-scroll-line" />
        </div>
      </div>
    </section>
  )
}
