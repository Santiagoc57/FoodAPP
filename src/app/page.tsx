'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { MealType, PriorityTag } from '@/types/recipe'
import {
  MEAL_TYPE_LABELS,
  MEAL_TYPE_EMOJI,
  PRIORITY_LABELS,
  PRIORITY_EMOJI,
} from '@/lib/utils/constants'

const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']
const PRIORITIES: PriorityTag[] = ['quick', 'cheap', 'healthy', 'filling']

export default function HomePage() {
  const router = useRouter()
  const [selectedMeal, setSelectedMeal] = useState<MealType | null>(null)
  const [selectedPriorities, setSelectedPriorities] = useState<PriorityTag[]>([])

  const togglePriority = (p: PriorityTag) => {
    setSelectedPriorities((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    )
  }

  const handleContinue = () => {
    const params = new URLSearchParams()
    if (selectedMeal) params.set('meal', selectedMeal)
    if (selectedPriorities.length > 0) params.set('priorities', selectedPriorities.join(','))
    router.push(`/ingredientes?${params.toString()}`)
  }

  return (
    <main className="min-h-screen px-5 pt-14 pb-nav">
      {/* Header */}
      <div className="animate-fade-in mb-2">
        <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
          Hola 👋
        </p>
        <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-tight">
          ¿Qué quieres<br/>
          <span style={{ color: 'var(--accent-primary)' }}>cocinar hoy?</span>
        </h1>
      </div>

      {/* Meal Type */}
      <section className="mt-7 animate-fade-in animate-fade-in-delay-1">
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
          Tipo de comida
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {MEAL_TYPES.map((meal) => {
            const isSelected = selectedMeal === meal
            return (
              <button
                key={meal}
                id={`meal-${meal}`}
                onClick={() => setSelectedMeal(isSelected ? null : meal)}
                className="flex items-center gap-2.5 py-3.5 px-4 rounded-2xl text-sm font-semibold transition-all duration-200"
                style={{
                  background: isSelected ? 'var(--accent-primary-dim)' : 'var(--bg-card)',
                  border: `1.5px solid ${isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,
                  color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  boxShadow: isSelected ? 'none' : 'var(--shadow-sm)',
                }}
              >
                <span className="text-xl">{MEAL_TYPE_EMOJI[meal]}</span>
                {MEAL_TYPE_LABELS[meal]}
              </button>
            )
          })}
        </div>
      </section>

      {/* Priorities */}
      <section className="mt-7 animate-fade-in animate-fade-in-delay-2">
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
          ¿Qué priorizas?
        </p>
        <div className="flex flex-wrap gap-2">
          {PRIORITIES.map((p) => {
            const isSelected = selectedPriorities.includes(p)
            return (
              <button
                key={p}
                id={`priority-${p}`}
                onClick={() => togglePriority(p)}
                className={`chip ${isSelected ? 'chip-selected' : ''}`}
                style={{
                  padding: '9px 16px',
                  fontSize: '0.8125rem',
                  ...(isSelected ? {
                    background: 'var(--accent-primary-dim)',
                    borderColor: 'var(--accent-primary)',
                    color: 'var(--accent-primary)',
                  } : {}),
                }}
              >
                <span>{PRIORITY_EMOJI[p]}</span>
                {PRIORITY_LABELS[p]}
              </button>
            )
          })}
        </div>
      </section>

      {/* Illustration area */}
      <div className="mt-8 text-center animate-fade-in animate-fade-in-delay-3">
        <div className="text-7xl mb-3">🫕</div>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Marca tus ingredientes y descubre recetas
        </p>
      </div>

      {/* CTA */}
      <div className="mt-8 animate-fade-in animate-fade-in-delay-3">
        <button
          id="btn-ver-opciones"
          onClick={handleContinue}
          className="btn-primary w-full py-4 text-base"
        >
          Siguiente →
        </button>
      </div>
    </main>
  )
}
