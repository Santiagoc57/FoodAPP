'use client'

import { Suspense, useMemo } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { getRecipeBySlug } from '@/lib/data/seed-recipes'
import { getIngredientById, getIngredientMap } from '@/lib/data/seed-ingredients'
import { calculateRecipeCost } from '@/lib/engines/cost'
import { calculateNutrition } from '@/lib/engines/nutrition'
import { formatCOP, formatKcal, formatTime } from '@/lib/utils/format'
import {
  MEAL_TYPE_EMOJI,
  MEAL_TYPE_LABELS,
  PRIORITY_EMOJI,
  PRIORITY_LABELS,
} from '@/lib/utils/constants'
import type { IngredientCategory } from '@/types/ingredient'

const INGREDIENT_CATEGORY_EMOJI: Record<IngredientCategory, string> = {
  'proteína': '🍗',
  'grano': '🍝',
  'fruta': '🍎',
  'lácteo': '🧀',
  'vegetal': '🥬',
  'condimento': '🧂',
  'bebida': '☕',
  'otro': '🥣',
}

function RecetaDetailContent() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  const slug = params.slug as string

  const selectedIngredientIds = (searchParams.get('ingredients') || '').split(',').filter(Boolean)
  const selectedSet = new Set(selectedIngredientIds)

  const recipe = useMemo(() => getRecipeBySlug(slug), [slug])
  const ingredientMap = useMemo(() => getIngredientMap(), [])

  if (!recipe) {
    return (
      <main className="app-page pb-nav">
        <section className="app-gutter empty-state" style={{ marginTop: '1rem' }}>
          <div className="empty-state__icon" aria-hidden="true">🤷</div>
          <h1 className="text-[1.5rem] font-black">Receta no encontrada</h1>
          <p className="mt-3 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
            Esta receta ya no está disponible o el enlace se rompió en el camino.
          </p>
          <button type="button" onClick={() => router.back()} className="btn-primary mt-6 px-6 py-4">
            Volver
          </button>
        </section>
      </main>
    )
  }

  const cost = calculateRecipeCost(recipe, ingredientMap)
  const nutrition = calculateNutrition(recipe, ingredientMap)
  const detailQuery = searchParams.toString()

  const ingredientGroups = recipe.ingredients.map((item) => {
    const ingredient = getIngredientById(item.ingredientId)
    const isPantry = ingredient?.isPantryBase ?? false
    const isAvailable = isPantry || selectedSet.has(item.ingredientId)
    return { ...item, ingredient, isPantry, isAvailable }
  })

  const missingCount = ingredientGroups.filter(
    (group) => !group.isAvailable && !group.isPantry && !group.isOptional
  ).length

  const handlePrimaryAction = () => {
    if (missingCount > 0) {
      router.push(detailQuery ? `/compra-minima?${detailQuery}` : '/ingredientes')
      return
    }

    document.getElementById('recipe-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="detail-page">
      <div className="detail-hero">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
        />

        <div className="detail-toolbar">
          <button
            type="button"
            onClick={() => router.back()}
            className="detail-toolbar__button"
            aria-label="Volver"
          >
            ←
          </button>

          <button type="button" className="detail-toolbar__button detail-toolbar__button--favorite" aria-label="Guardar">
            ♥
          </button>
        </div>
      </div>

      <section className="detail-panel">
        <div className="detail-pill-row detail-pill-row--hero">
          <span className="filter-pill filter-pill--accent">
            {MEAL_TYPE_EMOJI[recipe.mealType]} {MEAL_TYPE_LABELS[recipe.mealType]}
          </span>
          <span className="filter-pill">🍽 {recipe.servings} porción{recipe.servings > 1 ? 'es' : ''}</span>
          <span className="filter-pill">{recipe.difficulty}</span>
          {recipe.priorityTags.slice(0, 2).map((tag) => (
            <span key={tag} className="filter-pill">
              {PRIORITY_EMOJI[tag]} {PRIORITY_LABELS[tag]}
            </span>
          ))}
        </div>

        <header className="detail-summary-header">
          <h1 className="detail-summary-title">
            {recipe.title}
          </h1>
        </header>

        <section className="detail-hero-stats">
          <div className="detail-stat-grid detail-stat-grid--hero">
            <div className="detail-stat">
              <span className="detail-stat__icon" aria-hidden="true">⏱</span>
              <span className="detail-stat__eyebrow">Tiempo</span>
              <span className="detail-stat__value">{formatTime(recipe.prepTimeMinutes)}</span>
            </div>
            <div className="detail-stat">
              <span className="detail-stat__icon" aria-hidden="true">💸</span>
              <span className="detail-stat__eyebrow">Costo</span>
              <span className="detail-stat__value">{formatCOP(cost.costPerServingCOP)}</span>
            </div>
            <div className="detail-stat">
              <span className="detail-stat__icon" aria-hidden="true">🔥</span>
              <span className="detail-stat__eyebrow">Calorías</span>
              <span className="detail-stat__value">{formatKcal(nutrition.kcalPerServing)}</span>
            </div>
          </div>
        </section>

        <section className="detail-content-section" id="recipe-content">
          <div className="detail-divider-title">
            <h2 className="detail-section-title">Nutrición</h2>
            <div className="detail-divider-title__line" />
          </div>

          <div className="nutrition-grid">
            <div className="nutrition-card">
              <span className="nutrition-card__icon" aria-hidden="true">🍗</span>
              <span className="nutrition-card__label">Proteína</span>
              <span className="nutrition-card__value">{Math.round(nutrition.proteinPerServing)}g</span>
            </div>
            <div className="nutrition-card">
              <span className="nutrition-card__icon" aria-hidden="true">🥩</span>
              <span className="nutrition-card__label">Grasa</span>
              <span className="nutrition-card__value">{Math.round(nutrition.fatPerServing)}g</span>
            </div>
            <div className="nutrition-card">
              <span className="nutrition-card__icon" aria-hidden="true">🧅</span>
              <span className="nutrition-card__label">Carbo</span>
              <span className="nutrition-card__value">{Math.round(nutrition.carbsPerServing)}g</span>
            </div>
            <div className="nutrition-card">
              <span className="nutrition-card__icon" aria-hidden="true">🔥</span>
              <span className="nutrition-card__label">Calorías</span>
              <span className="nutrition-card__value">{Math.round(nutrition.kcalPerServing)}</span>
            </div>
          </div>
        </section>

        <section className="detail-content-section">
          <div className="detail-divider-title">
            <h2 className="detail-section-title">Ingredientes</h2>
            <div className="detail-divider-title__line" />
          </div>

          <div className="ingredient-card-strip">
            {ingredientGroups.map((group) => {
              const label = group.ingredient?.name ?? group.ingredientId

              return (
                <article
                  key={group.ingredientId}
                  className={`ingredient-tile ${group.isAvailable ? 'available' : 'missing'}`}
                >
                  <span className="ingredient-tile__icon" aria-hidden="true">
                    {group.ingredient ? INGREDIENT_CATEGORY_EMOJI[group.ingredient.category] : '🥣'}
                  </span>
                  <span className="ingredient-tile__title">{label}</span>
                  <span className="ingredient-tile__meta">
                    {group.quantity} {group.unit}
                  </span>
                  <span className="ingredient-tile__state" aria-hidden="true">
                    {group.isAvailable ? '✓' : '+'}
                  </span>
                </article>
              )
            })}
          </div>
        </section>

        <section className="detail-content-section" id="recipe-steps">
          <div className="detail-divider-title">
            <h2 className="detail-section-title">Instrucciones</h2>
            <div className="detail-divider-title__line" />
          </div>

          <div className="instruction-list">
            {recipe.instructionsMd.split('\n').filter(Boolean).map((step, index) => (
              <div key={index} className="instruction-step">
                <div className="instruction-step__number">{index + 1}</div>
                <div className="instruction-step__content">
                  <p className="instruction-step__title">Paso {index + 1}</p>
                  <p className="instruction-step__copy">{step.replace(/^\d+\.\s*/, '')}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="sticky bottom-4 mt-8 detail-sticky-cta">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="btn-primary w-full py-4 text-base"
          >
            {missingCount > 0 ? 'Añadir al carrito' : 'Empezar a cocinar'}
          </button>
        </div>
      </section>
    </main>
  )
}

export default function RecetaDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="text-xl">🍳 Preparando receta...</div></div>}>
      <RecetaDetailContent />
    </Suspense>
  )
}
