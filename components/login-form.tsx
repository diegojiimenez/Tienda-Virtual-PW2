'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Link from 'next/link'

export function LoginForm() {
  const containerRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isButtonHovered, setIsButtonHovered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial animations
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo(
        '.login-title',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 }
      )
        .fromTo(
          '.login-subtitle',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          '.form-field',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          '-=0.4'
        )
        .fromTo(
          buttonRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.2'
        )
        .fromTo(
          '.login-footer',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.2'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  // Magnetic button effect
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setMousePosition({ x: x * 0.3, y: y * 0.3 })
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 })
    setIsButtonHovered(false)
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full relative flex items-center justify-center px-6 py-32 overflow-hidden"
    >
      {/* Deep dark gradient background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/40 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-muted/20 via-transparent to-transparent" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px),
                           linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }}
      />

      {/* Glassmorphism Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="glass border border-border/30 p-10 md:p-14">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="login-title text-3xl md:text-4xl font-extralight tracking-[0.1em] text-foreground mb-4">
              Welcome Back
            </h1>
            <p className="login-subtitle text-xs tracking-[0.3em] uppercase text-muted-foreground">
              Sign in to your account
            </p>
          </div>

          {/* Form */}
          <form ref={formRef} className="space-y-8">
            {/* Email Field */}
            <div className="form-field space-y-2">
              <label
                htmlFor="email"
                className="block text-[10px] tracking-[0.3em] uppercase text-muted-foreground"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-muted-foreground focus:outline-none transition-colors duration-300"
                placeholder="your@email.com"
              />
            </div>

            {/* Password Field */}
            <div className="form-field space-y-2">
              <label
                htmlFor="password"
                className="block text-[10px] tracking-[0.3em] uppercase text-muted-foreground"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full bg-transparent border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-muted-foreground focus:outline-none transition-colors duration-300"
                placeholder="••••••••"
              />
            </div>

            {/* Remember & Forgot */}
            <div className="form-field flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative w-4 h-4 border border-border group-hover:border-muted-foreground transition-colors duration-300">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="absolute inset-0.5 bg-foreground scale-0 peer-checked:scale-100 transition-transform duration-200" />
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  Remember me
                </span>
              </label>
              <Link
                href="#"
                className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit Button with Magnetic Effect */}
            <button
              ref={buttonRef}
              type="submit"
              className="relative w-full py-4 mt-4 text-xs tracking-[0.3em] uppercase bg-foreground text-background overflow-hidden transition-all duration-300 hover:bg-accent hover:text-accent-foreground"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsButtonHovered(true)}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: isButtonHovered
                  ? `translate(${mousePosition.x}px, ${mousePosition.y}px)`
                  : 'translate(0, 0)',
                transition: isButtonHovered
                  ? 'transform 0.1s ease-out'
                  : 'transform 0.3s ease-out',
              }}
            >
              Sign In
            </button>
          </form>

          {/* Footer */}
          <div className="login-footer mt-10 text-center">
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
              {"Don't have an account? "}
              <Link
                href="#"
                className="text-foreground hover:text-muted-foreground transition-colors duration-300"
              >
                Create One
              </Link>
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/30 blur-3xl" />
      </div>
    </div>
  )
}
