'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { SVGProps } from 'react'

function HomeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M3 10.5L12 3l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.5 9.5V20h13V9.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 20v-5.5h5V20" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M5 12.5h14a2 2 0 0 1 2 2v1.5H3V14.5a2 2 0 0 1 2-2Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 12.5V10a5 5 0 0 1 10 0v2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 18.5h8" strokeLinecap="round" />
    </svg>
  )
}

function BookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h11.5v17H7a2.5 2.5 0 0 0-2.5 2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 3v19" strokeLinecap="round" />
      <path d="M11 7h4.5" strokeLinecap="round" />
    </svg>
  )
}

function CartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M3.5 5H5l1.8 8.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L19 8H7.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="19" r="1.5" />
      <circle cx="17" cy="19" r="1.5" />
    </svg>
  )
}

const NAV_ITEMS = [
  { href: '/', label: 'Inicio', Icon: HomeIcon },
  { href: '/ingredientes', label: 'Cocinar', Icon: CookIcon },
  { href: '/resultados', label: 'Recetas', Icon: BookIcon },
  { href: '/compra-minima', label: 'Compra', Icon: CartIcon },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="bottom-nav" id="bottom-nav" aria-label="Navegación principal">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href ||
          (item.href !== '/' && pathname.startsWith(item.href))

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item ${isActive ? 'active' : ''}`}
            id={`nav-${item.label.toLowerCase()}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="nav-icon">
              <item.Icon />
            </span>
            <span className="nav-label">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
