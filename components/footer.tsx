'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

export function Footer() {
  const footerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-content',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      )
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-background border-t border-border py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">
          {/* Brand */}
          <div className="footer-content md:col-span-1">
            <Link href="/" className="text-2xl tracking-[0.3em] font-light text-foreground">
              NOIR
            </Link>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground max-w-xs">
              Redefining the intersection of brutalist design and contemporary streetwear since 2024.
            </p>
          </div>

          {/* Shop */}
          <div className="footer-content">
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-foreground mb-6">Shop</h4>
            <ul className="space-y-3">
              {['New Arrivals', 'Best Sellers', 'Outerwear', 'Essentials', 'Sale'].map((item) => (
                <li key={item}>
                  <Link href="/shop" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div className="footer-content">
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-foreground mb-6">Information</h4>
            <ul className="space-y-3">
              {['About Us', 'Sustainability', 'Stores', 'Careers', 'Press'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-content">
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-foreground mb-6">Support</h4>
            <ul className="space-y-3">
              {['Contact', 'Shipping', 'Returns', 'Size Guide', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-content border-t border-border pt-12 mb-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-foreground mb-2">Newsletter</h4>
              <p className="text-xs text-muted-foreground">Subscribe for exclusive updates and early access.</p>
            </div>
            <form className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 bg-transparent border-b border-border py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-muted-foreground focus:outline-none transition-colors duration-300"
              />
              <button
                type="submit"
                className="ml-4 px-6 py-2 text-[10px] tracking-[0.2em] uppercase text-background bg-foreground hover:bg-accent transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-content flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[10px] text-muted-foreground">
          <p>© 2026 NOIR. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-foreground transition-colors duration-300">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors duration-300">Terms</Link>
            <Link href="#" className="hover:text-foreground transition-colors duration-300">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
