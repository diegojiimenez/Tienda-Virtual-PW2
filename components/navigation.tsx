'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

export function Navigation() {
  const pathname = usePathname()
  
  const links = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/login', label: 'Account' }
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link 
          href="/" 
          className="text-xl tracking-[0.3em] font-light text-foreground hover:text-muted-foreground transition-colors duration-300"
        >
          NOIR
        </Link>
        
        {/* Navigation Links */}
        <div className="flex items-center gap-8 md:gap-12">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-xs tracking-[0.2em] uppercase transition-all duration-300",
                pathname === link.href 
                  ? "text-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
