'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AppBadge } from '@/components/layout/AppBadge'
import type { MealType, PriorityTag } from '@/types/recipe'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'
import { getIngredientMap } from '@/lib/data/seed-ingredients'
import { calculateRecipeCost } from '@/lib/engines/cost'
import { calculateNutrition } from '@/lib/engines/nutrition'
import { MEAL_TYPE_LABELS, PRIORITY_EMOJI, PRIORITY_LABELS } from '@/lib/utils/constants'
import { formatCOP, formatKcal, formatTime } from '@/lib/utils/format'

const HOME_CATEGORIES: Array<{
  id: 'popular' | MealType
  label: string
  icon: string
}> = [
  { id: 'breakfast', label: 'Desayuno', icon: '🥐' },
  { id: 'lunch', label: 'Almuerzo', icon: '🍔' },
  { id: 'dinner', label: 'Cena', icon: '🍜' },
  { id: 'snack', label: 'Snack', icon: '🍪' },
  { id: 'popular', label: 'Popular', icon: '★' },
]

const HOME_PRIORITY_ORDER: PriorityTag[] = ['quick', 'healthy', 'cheap', 'filling']
const HOME_PRIORITY_LABELS: Record<PriorityTag, string> = {
  quick: 'Rápido',
  healthy: 'Nutritivo',
  cheap: 'Barato',
  filling: 'Llenador',
}

function getHomePriorityTag(priorityTags: PriorityTag[]): PriorityTag {
  for (const priority of HOME_PRIORITY_ORDER) {
    if (priorityTags.includes(priority)) return priority
  }

  return priorityTags[0] ?? 'quick'
}

export default function HomePage() {
  const router = useRouter()
  const [selectedMeal, setSelectedMeal] = useState<MealType | null>(null)
  const [search, setSearch] = useState('')
  const publishedRecipes = useMemo(() => getPublishedRecipes(), [])
  const ingredientMap = useMemo(() => getIngredientMap(), [])
  const normalizedSearch = search.trim().toLowerCase()

  const homeRecipes = useMemo(() => {
    if (!normalizedSearch) return publishedRecipes

    return publishedRecipes.filter((recipe) => recipe.title.toLowerCase().includes(normalizedSearch))
  }, [normalizedSearch, publishedRecipes])

  const homeCategoryCounts = useMemo(() => {
    const counts: Record<'popular' | MealType, number> = {
      popular: homeRecipes.length,
      breakfast: 0,
      lunch: 0,
      dinner: 0,
      snack: 0,
    }

    homeRecipes.forEach((recipe) => {
      counts[recipe.mealType] += 1
    })

    return counts
  }, [homeRecipes])

  const queryString = useMemo(() => {
    const params = new URLSearchParams()
    if (selectedMeal) params.set('meal', selectedMeal)
    return params.toString()
  }, [selectedMeal])

  const popularRecipes = useMemo(() => {
    let recipes = homeRecipes

    if (selectedMeal) {
      recipes = recipes.filter((recipe) => recipe.mealType === selectedMeal)
    }

    return recipes.slice(0, 3).map((recipe) => {
      const cost = calculateRecipeCost(recipe, ingredientMap)
      const nutrition = calculateNutrition(recipe, ingredientMap)
      const featurePriority = getHomePriorityTag(recipe.priorityTags)

      return {
        recipe,
        cost,
        nutrition,
        featurePriority,
      }
    })
  }, [homeRecipes, ingredientMap, selectedMeal])

  const handleExplore = () => {
    router.push(queryString ? `/ingredientes?${queryString}` : '/ingredientes')
  }

  const handleSeeAllRecipes = () => {
    router.push(queryString ? `/resultados?${queryString}` : '/resultados')
  }

  const sectionTitle = selectedMeal ? MEAL_TYPE_LABELS[selectedMeal] : 'Recetas populares'

  return (
    <main className="home-page pb-nav">
      <div className="home-stack">
        <header className="home-gutter animate-fade-in">
          <div className="home-topbar">
            <div className="flex items-center gap-3">
              <AppBadge />

              <div>
                <h1 className="brand-title">Come de una</h1>
              </div>
            </div>

            <button type="button" className="icon-button rounded-full" aria-label="Notificaciones">
              🔔
            </button>
          </div>
        </header>

        <section className="home-gutter animate-fade-in animate-fade-in-delay-1">
          <h2 className="home-title">¿Qué quieres hoy?</h2>
        </section>

        <section className="home-gutter search-shell animate-fade-in animate-fade-in-delay-1">
          <div className="search-box px-5">
            <span className="search-box__icon" aria-hidden="true">⌕</span>
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar recetas..."
              className="search-input"
              id="search-home"
            />
          </div>

          <button
            type="button"
            className="filter-trigger"
            onClick={handleExplore}
            aria-label="Ir a ingredientes"
          >
            ☷
          </button>
        </section>

        <section className="animate-fade-in animate-fade-in-delay-2">
          <div className="circle-scroll home-category-strip">
            {HOME_CATEGORIES.map((category) => {
              const isActive = category.id === 'popular' ? selectedMeal === null : selectedMeal === category.id

        return (
          <button
            key={category.id}
            type="button"
            className={`circle-choice ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedMeal(category.id === 'popular' ? null : category.id)}
            aria-pressed={isActive}
            id={`meal-${category.id}`}
          >
            <span className="circle-choice__icon-shell">
              <span className="circle-choice__icon" aria-hidden="true">
                {category.icon}
              </span>
              <span className="count-badge" aria-hidden="true">
                {homeCategoryCounts[category.id] > 99 ? '99+' : homeCategoryCounts[category.id]}
              </span>
            </span>
            <span className="circle-choice__label">{category.label}</span>
          </button>
        )
      })}
          </div>
        </section>

        <section className="animate-fade-in animate-fade-in-delay-2">
          <div className="home-gutter home-section-header">
            <div>
              <h2 className="home-section-title">{sectionTitle}</h2>
            </div>

            <button
              type="button"
              onClick={handleSeeAllRecipes}
              className="text-sm font-black"
              style={{ color: 'var(--accent-primary-strong)' }}
            >
              Ver todas
            </button>
          </div>

          {popularRecipes.length > 0 ? (
            <div className="home-gutter preview-grid">
              <Link
                href={`/receta/${popularRecipes[0].recipe.slug}${queryString ? `?${queryString}` : ''}`}
                className="preview-card preview-card--large"
              >
                <div className="preview-card__image">
                  <img src={popularRecipes[0].recipe.imageUrl} alt={popularRecipes[0].recipe.title} />
                  <div className="absolute left-3 top-3">
                    <span className="recipe-badge">⏱ {formatTime(popularRecipes[0].recipe.prepTimeMinutes)}</span>
                  </div>
                  <div className="absolute right-3 top-3">
                    <span
                      className="preview-card__priority-badge"
                      aria-label={PRIORITY_LABELS[popularRecipes[0].featurePriority]}
                      title={PRIORITY_LABELS[popularRecipes[0].featurePriority]}
                    >
                      {PRIORITY_EMOJI[popularRecipes[0].featurePriority]}
                    </span>
                  </div>
                </div>

                <div className="preview-card__content preview-card__content--large">
                  <h3 className="feature-recipe-title">{popularRecipes[0].recipe.title}</h3>
                  <p className="mt-2 text-[0.95rem]" style={{ color: 'var(--text-secondary)' }}>
                    {HOME_PRIORITY_LABELS[popularRecipes[0].featurePriority]}
                  </p>
                  <div className="preview-card__stats mt-3">
                    <span className="stat-pill">💸 {formatCOP(popularRecipes[0].cost.costPerServingCOP)}</span>
                    <span className="stat-pill">🔥 {formatKcal(popularRecipes[0].nutrition.kcalPerServing)}</span>
                  </div>
                </div>
              </Link>

              {popularRecipes.length > 1 ? (
                <div className="grid grid-cols-2 gap-4">
                  {popularRecipes.slice(1).map((recipe) => (
                    <Link
                      key={recipe.recipe.id}
                      href={`/receta/${recipe.recipe.slug}${queryString ? `?${queryString}` : ''}`}
                      className="preview-card"
                    >
                      <div className="preview-card__image">
                        <img src={recipe.recipe.imageUrl} alt={recipe.recipe.title} />
                        <div className="absolute top-3 right-3">
                          <span
                            className="preview-card__priority-badge preview-card__priority-badge--small"
                            aria-label={PRIORITY_LABELS[recipe.featurePriority]}
                            title={PRIORITY_LABELS[recipe.featurePriority]}
                          >
                            {PRIORITY_EMOJI[recipe.featurePriority]}
                          </span>
                        </div>
                      </div>

                      <div className="preview-card__content">
                        <h3 className="text-[1rem] font-black leading-tight">{recipe.recipe.title}</h3>
                        <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                          {MEAL_TYPE_LABELS[recipe.recipe.mealType]} • {formatTime(recipe.recipe.prepTimeMinutes)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ) : (
            <div className="home-gutter surface-card text-center">
              <p className="text-base font-black">No encontramos recetas con esa búsqueda</p>
              <p className="mt-2 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
                Prueba otro nombre o vuelve a “Popular” para ver más ideas.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
