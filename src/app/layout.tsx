import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { BottomNav } from '@/components/layout/BottomNav'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-app',
})

export const metadata: Metadata = {
  title: 'Come de una — ¿Qué quieres comer hoy?',
  description:
    'Marca lo que tienes en casa y Come de una te sugiere recetas rápidas, baratas y saludables.',
  keywords: ['recetas', 'cocina fácil', 'Colombia', 'ingredientes', 'come de una'],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  themeColor: '#F9F9F9',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={plusJakarta.variable}>
      <body className="antialiased">
        <div className="app-shell">
          <div className="app-shell__content">{children}</div>
          <BottomNav />
        </div>
      </body>
    </html>
  )
}
