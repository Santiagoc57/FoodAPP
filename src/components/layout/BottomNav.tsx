'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { href: '/', icon: '🏠', label: 'Inicio' },
  { href: '/ingredientes', icon: '🥘', label: 'Cocinar' },
  { href: '/resultados', icon: '📖', label: 'Recetas' },
  { href: '/compra-minima', icon: '🛒', label: 'Compra' },
]

export function BottomNav() {
  const pathname = usePathname()

  // Hide on recipe detail pages (fullscreen experience)
  if (pathname.startsWith('/receta/')) return null

  return (
    <nav className="bottom-nav" id="bottom-nav">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href ||
          (item.href !== '/' && pathname.startsWith(item.href))

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item ${isActive ? 'active' : ''}`}
            id={`nav-${item.label.toLowerCase()}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
