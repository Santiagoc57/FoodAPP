'use client'

import { Suspense, useMemo } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { AppBadge } from '@/components/layout/AppBadge'
import { matchRecipes } from '@/lib/engines/matching'
import { calculateRecipeCost } from '@/lib/engines/cost'
import { calculateNutrition } from '@/lib/engines/nutrition'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'
import { getIngredientMap } from '@/lib/data/seed-ingredients'
import { dedupeRecipeFamilyEntries, dedupeRecipesByFamily, getDailyRecipeRotationKey } from '@/lib/recipes/editorial'
import { RecipeCard } from '@/components/recipe/RecipeCard'
import { MEAL_TYPE_LABELS, PRIORITY_LABELS } from '@/lib/utils/constants'
import type { MealType, PriorityTag } from '@/types/recipe'
import type { MatchInput } from '@/types/matching'

const RECIPE_MEAL_FILTERS: Array<{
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

const RECIPE_PRIORITY_FILTERS: Array<{
  id: PriorityTag
  label: string
}> = [
  { id: 'cheap', label: 'Barato' },
  { id: 'quick', label: 'Rápido' },
  { id: 'healthy', label: 'Nutritivo' },
]

function ResultadosContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const meal = searchParams.get('meal') || undefined
  const priorities = (searchParams.get('priorities') || '').split(',').filter(Boolean) as PriorityTag[]
  const ingredientIds = (searchParams.get('ingredients') || '').split(',').filter(Boolean)
  const ingredientMap = useMemo(() => getIngredientMap(), [])
  const publishedRecipes = useMemo(() => getPublishedRecipes(), [])
  const recipeRotationKey = useMemo(() => getDailyRecipeRotationKey(), [])
  const isBrowseMode = ingredientIds.length === 0

  const results = useMemo(() => {
    const input: MatchInput = {
      selectedIngredientIds: ingredientIds,
      mealType: meal,
      priorities,
    }
    return matchRecipes(input, publishedRecipes, ingredientMap)
  }, [ingredientIds, ingredientMap, meal, priorities, publishedRecipes])

  const browseRecipes = useMemo(() => {
    const scopedRecipes = publishedRecipes
      .filter((recipe) => {
        if (!meal) return true
        if (meal === 'soup') return /sopa|crema|caldo|sancocho/i.test(recipe.title)
        if (meal === 'salad') return /ensalada/i.test(recipe.title)
        return recipe.mealType === meal
      })
      .map((recipe, index) => {
        const priorityHits = priorities.reduce((sum, priority) => (
          recipe.priorityTags.includes(priority) ? sum + 1 : sum
        ), 0)
        const cost = calculateRecipeCost(recipe, ingredientMap)
        const nutrition = calculateNutrition(recipe, ingredientMap)

        return {
          index,
          priorityHits,
          recipe,
          cost,
          nutrition,
        }
      })
      .filter((item) => priorities.length === 0 || item.priorityHits > 0)

    const orderedRecipes = priorities.length > 0
      ? scopedRecipes.sort((a, b) => (
        b.priorityHits - a.priorityHits ||
        a.recipe.prepTimeMinutes - b.recipe.prepTimeMinutes ||
        a.cost.costPerServingCOP - b.cost.costPerServingCOP ||
        a.index - b.index
      ))
      : scopedRecipes

    return dedupeRecipeFamilyEntries(
      orderedRecipes,
      priorities.length === 0 ? { rotationKey: recipeRotationKey } : {},
    ).map((item) => ({
      recipe: item.recipe,
      category: 'ready' as const,
      score: item.priorityHits,
      matchedIngredients: [],
      missingIngredients: [],
      totalCostCOP: item.cost.totalCostCOP,
      costPerServingCOP: item.cost.costPerServingCOP,
      totalKcal: item.nutrition.totalKcal,
      kcalPerServing: item.nutrition.kcalPerServing,
      proteinPerServing: item.nutrition.proteinPerServing,
      carbsPerServing: item.nutrition.carbsPerServing,
      fatPerServing: item.nutrition.fatPerServing,
      satietyLabel: item.nutrition.satietyLabel,
    }))
  }, [ingredientMap, meal, priorities, publishedRecipes, recipeRotationKey])

  const totalResults = isBrowseMode
    ? browseRecipes.length
    : results.ready.length + results.almost.length
  const paramsString = searchParams.toString()
  const shoppingUrl = `/compra-minima?${paramsString}`
  const browseTitle = meal
    ? (MEAL_TYPE_LABELS[meal as keyof typeof MEAL_TYPE_LABELS] || (meal === 'soup' ? 'Sopas' : 'Ensaladas'))
    : 'Todas las recetas'
  const activeFilters = priorities.map((priority) => PRIORITY_LABELS[priority])

  const mealCounts = useMemo(() => {
    const counts: Record<'popular' | MealType | 'soup' | 'salad', number> = {
      popular: 0,
      breakfast: 0,
      lunch: 0,
      dinner: 0,
      snack: 0,
      soup: 0,
      salad: 0,
    }

    if (isBrowseMode) {
      const filteredBrowseRecipes = publishedRecipes.filter((recipe) => (
        priorities.length === 0 || priorities.some((priority) => recipe.priorityTags.includes(priority))
      ))

      counts.popular = dedupeRecipesByFamily(filteredBrowseRecipes).length

      ;(['breakfast', 'lunch', 'dinner', 'snack'] as MealType[]).forEach((mealType) => {
        counts[mealType] = dedupeRecipesByFamily(
          filteredBrowseRecipes.filter((recipe) => recipe.mealType === mealType)
        ).length
      })

      counts.soup = dedupeRecipesByFamily(
        filteredBrowseRecipes.filter((recipe) => /sopa|crema|caldo|sancocho/i.test(recipe.title))
      ).length
      counts.salad = dedupeRecipesByFamily(
        filteredBrowseRecipes.filter((recipe) => /ensalada/i.test(recipe.title))
      ).length

      return counts
    }

    const allMealResults = matchRecipes(
      { selectedIngredientIds: ingredientIds, priorities },
      publishedRecipes,
      ingredientMap,
    )
    counts.popular = allMealResults.ready.length + allMealResults.almost.length

    ;(['breakfast', 'lunch', 'dinner', 'snack'] as MealType[]).forEach((mealType) => {
      const mealResults = matchRecipes(
        { selectedIngredientIds: ingredientIds, mealType, priorities },
        publishedRecipes,
        ingredientMap,
      )

      counts[mealType] = mealResults.ready.length + mealResults.almost.length
    })

    return counts
  }, [ingredientIds, ingredientMap, isBrowseMode, priorities, publishedRecipes])

  const handleMealSelect = (nextMeal: MealType | 'soup' | 'salad' | null) => {
    const params = new URLSearchParams(searchParams.toString())

    if (nextMeal) params.set('meal', nextMeal)
    else params.delete('meal')

    const nextQuery = params.toString()
    router.push(nextQuery ? `/resultados?${nextQuery}` : '/resultados')
  }

  const handlePriorityToggle = (nextPriority: PriorityTag) => {
    const params = new URLSearchParams(searchParams.toString())
    const current = new Set(
      (params.get('priorities') || '')
        .split(',')
        .filter((value): value is PriorityTag => RECIPE_PRIORITY_FILTERS.some((filter) => filter.id === value))
    )

    if (current.has(nextPriority)) current.delete(nextPriority)
    else current.add(nextPriority)

    if (current.size > 0) params.set('priorities', Array.from(current).join(','))
    else params.delete('priorities')

    const nextQuery = params.toString()
    router.push(nextQuery ? `/resultados?${nextQuery}` : '/resultados')
  }

  return (
    <main className="app-page pb-nav">
      <div className="app-stack">
        <header className="app-gutter topbar animate-fade-in">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="icon-button icon-button--back"
              id="btn-back"
              aria-label="Volver"
            >
              ←
            </button>
            <div className="topbar-meta">
              <h1 className="screen-title">Recetas</h1>
            </div>
          </div>

          <AppBadge compact />
        </header>

        <section className="animate-fade-in animate-fade-in-delay-1">
          <div className="circle-scroll home-category-strip">
            {RECIPE_MEAL_FILTERS.map((category) => {
              const isActive = category.id === 'popular' ? !meal : meal === category.id

              return (
                <button
                  key={category.id}
                  type="button"
                  className={`circle-choice ${isActive ? 'active' : ''}`}
                  onClick={() => handleMealSelect(category.id === 'popular' ? null : category.id)}
                  aria-pressed={isActive}
                  id={`recipes-meal-${category.id}`}
                >
                  <span className="circle-choice__icon-shell">
                    <span className="circle-choice__icon" aria-hidden="true">
                      {category.icon}
                    </span>
                    <span className="count-badge" aria-hidden="true">
                      {mealCounts[category.id] > 99 ? '99+' : mealCounts[category.id]}
                    </span>
                  </span>
                  <span className="circle-choice__label">{category.label}</span>
                </button>
              )
            })}
          </div>

          {isBrowseMode ? (
            <div className="app-gutter">
              <div className="recipes-priority-strip">
                {RECIPE_PRIORITY_FILTERS.map((filter) => {
                  const isActive = priorities.includes(filter.id)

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
            </div>
          ) : activeFilters.length > 0 ? (
            <div className="app-gutter">
              <div className="detail-pill-row mt-4">
                {activeFilters.map((filter) => (
                  <span key={filter} className="filter-pill filter-pill--accent">
                    {filter}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        {totalResults === 0 ? (
          <section className="app-gutter empty-state animate-fade-in animate-fade-in-delay-2">
            <div className="empty-state__icon" aria-hidden="true">🍳</div>
            <h2 className="text-[1.35rem] font-black">{isBrowseMode ? 'Sin recetas por ahora' : 'Sin recetas todavía'}</h2>
          </section>
        ) : isBrowseMode ? (
          <section className="app-gutter animate-fade-in animate-fade-in-delay-2">
            <div className="section-header results-section-header">
              <div>
                <h2 className="section-title results-section-title--browse">{browseTitle}</h2>
              </div>
            </div>

            <div className="recipe-grid recipe-grid--browse">
              {browseRecipes.map((match) => (
                <RecipeCard
                  key={match.recipe.id}
                  matched={match}
                  searchParams={paramsString}
                  variant="browse"
                />
              ))}
            </div>
          </section>
        ) : (
          <div className="space-y-8">
            {results.ready.length > 0 ? (
              <section className="app-gutter animate-fade-in animate-fade-in-delay-2">
                <div className="section-header results-section-header">
                  <div>
                    <span className="section-label">Listas para cocinar</span>
                    <h2 className="section-title mt-1">Ya puedes hacerlas</h2>
                  </div>
                  <p className="section-note">Estas ya están completas con lo que marcaste en tu nevera.</p>
                </div>

                <div className="recipe-grid">
                  {results.ready.map((match) => (
                    <RecipeCard key={match.recipe.id} matched={match} searchParams={paramsString} />
                  ))}
                </div>
              </section>
            ) : null}

            {results.almost.length > 0 ? (
              <section className="app-gutter animate-fade-in animate-fade-in-delay-3">
                <div className="section-header results-section-header">
                  <div>
                    <span className="section-label">Te falta poco</span>
                    <h2 className="section-title mt-1">Una compra mínima y sale</h2>
                  </div>
                </div>

                <div className="recipe-grid">
                  {results.almost.map((match) => (
                    <RecipeCard key={match.recipe.id} matched={match} searchParams={paramsString} />
                  ))}
                </div>

                <Link
                  href={shoppingUrl}
                  className="btn-subtle mt-5 w-full justify-center py-4"
                  id="btn-shopping"
                >
                  Ver lista de compra mínima
                </Link>
              </section>
            ) : null}
          </div>
        )}
      </div>
    </main>
  )
}

export default function ResultadosPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-xl">📖 Buscando recetas...</div></div>}>
      <ResultadosContent />
    </Suspense>
  )
}
