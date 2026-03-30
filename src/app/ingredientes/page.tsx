'use client'

import { useState, useMemo, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getSelectableIngredients } from '@/lib/data/seed-ingredients'
import type { IngredientCategory } from '@/types/ingredient'

const CATEGORY_LABELS: Record<IngredientCategory, string> = {
  'proteína': '🥩 Proteínas',
  'grano': '🌾 Granos',
  'fruta': '🍎 Frutas',
  'lácteo': '🥛 Lácteos',
  'vegetal': '🥬 Vegetales',
  'condimento': '🧂 Condimentos',
  'bebida': '☕ Bebidas',
  'otro': '📦 Otros',
}

const CATEGORY_ORDER: IngredientCategory[] = [
  'proteína', 'grano', 'lácteo', 'fruta', 'vegetal', 'bebida', 'otro'
]

function IngredientesContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const meal = searchParams.get('meal') || ''
  const priorities = searchParams.get('priorities') || ''

  const allIngredients = useMemo(() => getSelectableIngredients(), [])
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return allIngredients
    const q = search.toLowerCase()
    return allIngredients.filter((i) => i.name.toLowerCase().includes(q))
  }, [allIngredients, search])

  const grouped = useMemo(() => {
    const groups = new Map<IngredientCategory, typeof filtered>()
    for (const cat of CATEGORY_ORDER) {
      const items = filtered.filter((i) => i.category === cat)
      if (items.length > 0) groups.set(cat, items)
    }
    return groups
  }, [filtered])

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleShowRecipes = () => {
    const params = new URLSearchParams()
    if (meal) params.set('meal', meal)
    if (priorities) params.set('priorities', priorities)
    params.set('ingredients', Array.from(selected).join(','))
    router.push(`/resultados?${params.toString()}`)
  }

  return (
    <main className="min-h-screen px-5 pt-10 pb-nav">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.back()}
          className="btn-icon"
          id="btn-back"
          aria-label="Volver"
        >
          ←
        </button>
        <div>
          <h1 className="text-[1.375rem] font-bold">Tu nevera</h1>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Marca lo que tienes en casa
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <span className="absolute left-4 top-1/2 -translate-y-[45%] text-[1.1rem]">🔍</span>
        <input
          id="search-ingredients"
          type="text"
          placeholder="Buscar un ingrediente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Selected count info */}
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold" style={{ color: selected.size > 0 ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
          {selected.size} seleccionado{selected.size !== 1 ? 's' : ''}
        </span>
        {selected.size > 0 && (
          <button
            onClick={() => setSelected(new Set())}
            className="text-xs font-semibold underline"
            style={{ color: 'var(--text-muted)' }}
          >
            Limpiar todo
          </button>
        )}
      </div>

      {/* Ingredient Grid */}
      <div className="space-y-7 pb-24">
        {Array.from(grouped.entries()).map(([category, items]) => (
          <section key={category}>
            <h2 className="text-xs font-bold uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-secondary)' }}>
              {CATEGORY_LABELS[category]}
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              {items.map((ingredient) => {
                const isSelected = selected.has(ingredient.id)
                return (
                  <button
                    key={ingredient.id}
                    id={`ingredient-${ingredient.slug}`}
                    onClick={() => toggle(ingredient.id)}
                    className={`ingredient-card ${isSelected ? 'selected' : ''}`}
                  >
                    <div
                      className="w-5 h-5 rounded-[6px] flex items-center justify-center text-[10px] font-extrabold transition-all duration-200"
                      style={{
                        background: isSelected ? 'var(--accent-primary)' : 'transparent',
                        border: isSelected ? 'none' : '1.5px solid var(--border-medium)',
                        color: isSelected ? '#fff' : 'transparent',
                      }}
                    >
                      {isSelected ? '✓' : ''}
                    </div>
                    <span className="text-[0.8125rem] font-semibold transition-colors duration-200"
                      style={{ color: isSelected ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                      {ingredient.name}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-[calc(72px+env(safe-area-inset-bottom))] left-0 right-0 p-5 pointer-events-none"
        style={{
          background: 'linear-gradient(0deg, var(--bg-primary) 20%, transparent)',
        }}>
        <div className="max-w-[390px] mx-auto pointer-events-auto flex justify-center">
          <button
            id="btn-show-recipes"
            onClick={handleShowRecipes}
            disabled={selected.size === 0}
            className="btn-primary w-[85%] py-3.5 text-sm"
          >
            {selected.size === 0
              ? 'Elige ingredientes'
              : `Descubrir recetas (${selected.size})`}
          </button>
        </div>
      </div>
    </main>
  )
}

export default function IngredientesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-xl">🍳 Cargando...</div></div>}>
      <IngredientesContent />
    </Suspense>
  )
}
