'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AppBadge } from '@/components/layout/AppBadge'
import { RecipeCard } from '@/components/recipe/RecipeCard'
import type { MealType, PriorityTag } from '@/types/recipe'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'
import { getIngredientMap } from '@/lib/data/seed-ingredients'
import { calculateRecipeCost } from '@/lib/engines/cost'
import { calculateNutrition } from '@/lib/engines/nutrition'
import { dedupeRecipesByFamily, getDailyRecipeRotationKey, selectHomePreviewRecipes } from '@/lib/recipes/editorial'
import { MEAL_TYPE_LABELS, PRIORITY_EMOJI, PRIORITY_LABELS } from '@/lib/utils/constants'
import { formatCOP, formatKcal, formatTime } from '@/lib/utils/format'

const HOME_CATEGORIES: Array<{
  id: 'popular' | MealType | 'soup' | 'salad'
  label: string
  icon: string
}> = [
  { id: 'breakfast', label: 'Desayuno', icon: '🥐' },
  { id: 'lunch', label: 'Almuerzo', icon: '🍔' },
  { id: 'dinner', label: 'Cena', icon: '🍜' },
  { id: 'snack', label: 'Snack', icon: '🍪' },
  { id: 'soup', label: 'Sopas', icon: '🥣' },
  { id: 'salad', label: 'Ensaladas', icon: '🥗' },
  { id: 'popular', label: 'Popular', icon: '★' },
]

const HOME_PRIORITY_ORDER: PriorityTag[] = ['quick', 'healthy', 'cheap', 'filling']
const HOME_PRIORITY_FILTERS: Array<{
  id: PriorityTag
  label: string
}> = [
  { id: 'quick', label: 'Rápido' },
  { id: 'cheap', label: 'Barato' },
  { id: 'healthy', label: 'Nutritivo' },
]
const HOME_RECIPE_BATCH_SIZE = 6

function getHomePriorityTag(priorityTags: PriorityTag[]): PriorityTag {
  for (const priority of HOME_PRIORITY_ORDER) {
    if (priorityTags.includes(priority)) return priority
  }

  return priorityTags[0] ?? 'quick'
}

export default function HomePage() {
  const router = useRouter()
  const [selectedMeal, setSelectedMeal] = useState<MealType | 'soup' | 'salad' | null>(null)
  const [selectedPriorities, setSelectedPriorities] = useState<PriorityTag[]>([])
  const [search, setSearch] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [visibleRecipeCount, setVisibleRecipeCount] = useState(HOME_RECIPE_BATCH_SIZE)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const recipeLoadMoreRef = useRef<HTMLDivElement>(null)
  const publishedRecipes = useMemo(() => getPublishedRecipes(), [])
  const ingredientMap = useMemo(() => getIngredientMap(), [])
  const recipeRotationKey = useMemo(() => getDailyRecipeRotationKey(), [])
  const normalizedSearch = search.trim().toLowerCase()
  const shouldShowSearch = isSearchOpen || search.length > 0
  const shouldRotateRecipeFamilies = normalizedSearch.length === 0 && selectedPriorities.length === 0

  useEffect(() => {
    if (!isSearchOpen) return

    searchInputRef.current?.focus()
  }, [isSearchOpen])

  const homeRecipes = useMemo(() => {
    let recipes = publishedRecipes

    if (normalizedSearch) {
      recipes = recipes.filter((recipe) => recipe.title.toLowerCase().includes(normalizedSearch))
    }

    if (selectedPriorities.length > 0) {
      recipes = recipes.filter((recipe) => (
        selectedPriorities.some((priority) => recipe.priorityTags.includes(priority))
      ))
    }

    return recipes
  }, [normalizedSearch, publishedRecipes, selectedPriorities])

  const homeCategoryCounts = useMemo(() => {
    const counts: Record<'popular' | MealType | 'soup' | 'salad', number> = {
      popular: dedupeRecipesByFamily(homeRecipes).length,
      breakfast: 0,
      lunch: 0,
      dinner: 0,
      snack: 0,
      soup: 0,
      salad: 0,
    }

    ;(['breakfast', 'lunch', 'dinner', 'snack'] as MealType[]).forEach((mealType) => {
      counts[mealType] = dedupeRecipesByFamily(
        homeRecipes.filter((recipe) => recipe.mealType === mealType)
      ).length
    })

    counts.soup = dedupeRecipesByFamily(
      homeRecipes.filter((recipe) => /sopa|crema|caldo|sancocho/i.test(recipe.title))
    ).length
    counts.salad = dedupeRecipesByFamily(
      homeRecipes.filter((recipe) => /ensalada/i.test(recipe.title))
    ).length

    return counts
  }, [homeRecipes])

  const queryString = useMemo(() => {
    const params = new URLSearchParams()
    if (selectedMeal) params.set('meal', selectedMeal)
    if (selectedPriorities.length > 0) params.set('priorities', selectedPriorities.join(','))
    return params.toString()
  }, [selectedMeal, selectedPriorities])

  const homeRecipePool = useMemo(() => {
    let recipes = homeRecipes

    if (selectedMeal) {
      if (selectedMeal === 'soup') {
        recipes = recipes.filter((recipe) => /sopa|crema|caldo|sancocho/i.test(recipe.title))
      } else if (selectedMeal === 'salad') {
        recipes = recipes.filter((recipe) => /ensalada/i.test(recipe.title))
      } else {
        recipes = recipes.filter((recipe) => recipe.mealType === selectedMeal)
      }
    }

    return recipes
  }, [homeRecipes, selectedMeal])

  const availableRecipeCount = useMemo(() => (
    dedupeRecipesByFamily(homeRecipePool).length
  ), [homeRecipePool])

  const visibleRecipes = useMemo(() => (
    selectHomePreviewRecipes(
      homeRecipePool,
      visibleRecipeCount,
      shouldRotateRecipeFamilies ? { rotationKey: recipeRotationKey } : {},
    ).map((recipe) => {
      const cost = calculateRecipeCost(recipe, ingredientMap)
      const nutrition = calculateNutrition(recipe, ingredientMap)
      const featurePriority = getHomePriorityTag(recipe.priorityTags)

      return {
        recipe,
        cost,
        nutrition,
        featurePriority,
        matched: {
          recipe,
          category: 'ready' as const,
          score: 0,
          matchedIngredients: [],
          missingIngredients: [],
          totalCostCOP: cost.totalCostCOP,
          costPerServingCOP: cost.costPerServingCOP,
          totalKcal: nutrition.totalKcal,
          kcalPerServing: nutrition.kcalPerServing,
          proteinPerServing: nutrition.proteinPerServing,
          carbsPerServing: nutrition.carbsPerServing,
          fatPerServing: nutrition.fatPerServing,
          satietyLabel: nutrition.satietyLabel,
        },
      }
    })
  ), [homeRecipePool, ingredientMap, recipeRotationKey, shouldRotateRecipeFamilies, visibleRecipeCount])

  const hasMoreRecipes = visibleRecipes.length < availableRecipeCount

  useEffect(() => {
    if (!hasMoreRecipes) return

    const loadMoreTarget = recipeLoadMoreRef.current
    if (!loadMoreTarget) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return

        setVisibleRecipeCount((current) => Math.min(
          current + HOME_RECIPE_BATCH_SIZE,
          availableRecipeCount,
        ))
      },
      { rootMargin: '240px 0px' },
    )

    observer.observe(loadMoreTarget)

    return () => observer.disconnect()
  }, [availableRecipeCount, hasMoreRecipes])

  const handleSeeAllRecipes = () => {
    router.push(queryString ? `/resultados?${queryString}` : '/resultados')
  }

  const handleMealSelect = (nextMeal: MealType | 'soup' | 'salad' | null) => {
    setSelectedMeal(nextMeal)
    setVisibleRecipeCount(HOME_RECIPE_BATCH_SIZE)
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setVisibleRecipeCount(HOME_RECIPE_BATCH_SIZE)
  }

  const handlePriorityToggle = (nextPriority: PriorityTag) => {
    setVisibleRecipeCount(HOME_RECIPE_BATCH_SIZE)
    setSelectedPriorities((current) => (
      current.includes(nextPriority)
        ? current.filter((priority) => priority !== nextPriority)
        : [...current, nextPriority]
    ))
  }

  const handleClearSearch = () => {
    setSearch('')
    setIsSearchOpen(false)
    setVisibleRecipeCount(HOME_RECIPE_BATCH_SIZE)
  }

  const sectionTitle = selectedMeal
    ? (MEAL_TYPE_LABELS[selectedMeal as keyof typeof MEAL_TYPE_LABELS] || (selectedMeal === 'soup' ? 'Sopas' : 'Ensaladas'))
    : 'Recetas populares'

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
          <h2 className="home-title">
            <button
              type="button"
              className={`home-title-trigger${shouldShowSearch ? ' active' : ''}`}
              onClick={() => setIsSearchOpen((current) => !current)}
              aria-expanded={shouldShowSearch}
              aria-controls="home-search-panel"
            >
              <span>¿Qué quieres comer hoy?</span>
              <span className="home-title-search-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </span>
            </button>
          </h2>
        </section>

        {shouldShowSearch ? (
          <section
            id="home-search-panel"
            className="home-gutter search-shell home-search-panel animate-fade-in animate-fade-in-delay-1"
          >
            <div className="search-box">
              <svg
                className="search-box__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Buscar recetas..."
                className="search-input"
                id="search-home"
              />
              {search ? (
                <button
                  type="button"
                  className="search-box__clear"
                  onClick={handleClearSearch}
                  aria-label="Limpiar búsqueda"
                >
                  Limpiar
                </button>
              ) : null}
            </div>
          </section>
        ) : null}

        <section className="animate-fade-in animate-fade-in-delay-2">
          <div className="circle-scroll home-category-strip">
            {HOME_CATEGORIES.map((category) => {
              const isActive = category.id === 'popular' ? selectedMeal === null : selectedMeal === category.id

        return (
                  <button
            key={category.id}
            type="button"
            className={`circle-choice ${isActive ? 'active' : ''}`}
                  onClick={() => handleMealSelect(category.id === 'popular' ? null : category.id)}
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

        <section className="home-gutter animate-fade-in animate-fade-in-delay-2">
          <div className="recipes-priority-strip recipes-priority-strip--home">
            {HOME_PRIORITY_FILTERS.map((filter) => {
              const isActive = selectedPriorities.includes(filter.id)

              return (
                <button
                  key={filter.id}
                  type="button"
                  className={`recipes-priority-filter ${isActive ? 'active' : ''}`}
                  onClick={() => handlePriorityToggle(filter.id)}
                  aria-pressed={isActive}
                >
                  <span>{filter.label}</span>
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

          {visibleRecipes.length > 0 ? (
            <div className="home-gutter preview-grid">
              <Link
                href={`/receta/${visibleRecipes[0].recipe.slug}${queryString ? `?${queryString}` : ''}`}
                className="preview-card preview-card--large"
              >
                <div className="preview-card__image">
                  <img src={visibleRecipes[0].recipe.imageUrl} alt={visibleRecipes[0].recipe.title} />
                  <div className="absolute left-3 top-3">
                    <span className="recipe-badge">⏱ {formatTime(visibleRecipes[0].recipe.prepTimeMinutes)}</span>
                  </div>
                  <div className="absolute right-3 top-3">
                    <span
                      className="preview-card__priority-badge"
                      aria-label={PRIORITY_LABELS[visibleRecipes[0].featurePriority]}
                      title={PRIORITY_LABELS[visibleRecipes[0].featurePriority]}
                    >
                      {PRIORITY_EMOJI[visibleRecipes[0].featurePriority]}
                    </span>
                  </div>
                </div>

                <div className="preview-card__content preview-card__content--large">
                  <h3 className="feature-recipe-title">{visibleRecipes[0].recipe.title}</h3>
                  <div className="preview-card__stats">
                    <span className="stat-pill">🔥 {formatKcal(visibleRecipes[0].nutrition.kcalPerServing)}</span>
                    <span className="stat-pill">💸 {formatCOP(visibleRecipes[0].cost.costPerServingCOP)}</span>
                  </div>
                </div>
              </Link>

              {visibleRecipes.length > 1 ? (
                <div className="grid grid-cols-2 gap-4">
                  {visibleRecipes.slice(1).map((recipe) => (
                    <RecipeCard
                      key={recipe.recipe.id}
                      matched={recipe.matched}
                      searchParams={queryString}
                      variant="browse"
                    />
                  ))}
                </div>
              ) : null}

              {hasMoreRecipes ? (
                <div ref={recipeLoadMoreRef} className="home-load-more" aria-hidden="true">
                  <span>Cargando más recetas...</span>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="home-gutter surface-card text-center">
              <p className="text-base font-black">No encontramos recetas con esa búsqueda</p>
              <p className="mt-2 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
                Prueba otro nombre, quita filtros o vuelve a “Popular” para ver más ideas.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
