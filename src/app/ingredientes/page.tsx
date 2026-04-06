'use client'

import { Suspense, useDeferredValue, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AppBadge } from '@/components/layout/AppBadge'
import { getSelectableIngredients } from '@/lib/data/seed-ingredients'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'
import { matchRecipes } from '@/lib/engines/matching'
import { searchIngredientCandidates } from '@/lib/ingredients/free-text'
import { RecipeCard } from '@/components/recipe/RecipeCard'
import type { MatchInput } from '@/types/matching'
import type { PriorityTag } from '@/types/recipe'

const ASSUMED_PANTRY_COPY = 'Asumimos sal, azucar, aceite, pimienta, margarina y agua como basicos.'

function IngredientesContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const meal = searchParams.get('meal') || ''
  const priorities = searchParams.get('priorities') || ''
  const priorityTags = useMemo(
    () => priorities.split(',').filter(Boolean) as PriorityTag[],
    [priorities]
  )

  const allIngredients = useMemo(() => getSelectableIngredients(), [])
  const publishedRecipes = useMemo(() => getPublishedRecipes(), [])
  const ingredientMap = useMemo(
    () => new Map(allIngredients.map((ingredient) => [ingredient.id, ingredient])),
    [allIngredients]
  )

  const [manualSearch, setManualSearch] = useState('')
  const [manualSelectedIds, setManualSelectedIds] = useState<Set<string>>(new Set())
  const deferredManualSearch = useDeferredValue(manualSearch)

  const effectiveSelectedIds = useMemo(
    () => Array.from(manualSelectedIds),
    [manualSelectedIds]
  )

  const selectedIngredients = useMemo(
    () => effectiveSelectedIds
      .map((id) => ingredientMap.get(id))
      .filter((ingredient): ingredient is NonNullable<typeof ingredient> => Boolean(ingredient)),
    [effectiveSelectedIds, ingredientMap]
  )

  const manualCandidates = useMemo(
    () => searchIngredientCandidates(deferredManualSearch, allIngredients, effectiveSelectedIds).slice(0, 6),
    [allIngredients, deferredManualSearch, effectiveSelectedIds]
  )

  const liveResults = useMemo(() => {
    const input: MatchInput = {
      selectedIngredientIds: effectiveSelectedIds,
      mealType: meal || undefined,
      priorities: priorityTags,
    }

    return matchRecipes(input, publishedRecipes, ingredientMap)
  }, [effectiveSelectedIds, ingredientMap, meal, priorityTags, publishedRecipes])

  const liveReadyPreview = useMemo(
    () => liveResults.ready.slice(0, 2),
    [liveResults.ready]
  )

  const liveAlmostPreview = useMemo(
    () => liveResults.almost.slice(0, 2),
    [liveResults.almost]
  )

  const previewParamsString = useMemo(() => {
    const params = new URLSearchParams()
    if (meal) params.set('meal', meal)
    if (priorities) params.set('priorities', priorities)
    if (effectiveSelectedIds.length > 0) params.set('ingredients', effectiveSelectedIds.join(','))
    return params.toString()
  }, [effectiveSelectedIds, meal, priorities])

  const handleRemoveIngredient = (id: string) => {
    setManualSelectedIds((current) => {
      if (!current.has(id)) return current
      const next = new Set(current)
      next.delete(id)
      return next
    })
  }

  const handleAddManualIngredient = (id: string) => {
    setManualSelectedIds((current) => {
      if (current.has(id)) return current
      const next = new Set(current)
      next.add(id)
      return next
    })

    setManualSearch('')
  }

  const handleClear = () => {
    setManualSearch('')
    setManualSelectedIds(new Set())
  }

  const handleShowRecipes = () => {
    const params = new URLSearchParams()
    if (meal) params.set('meal', meal)
    if (priorities) params.set('priorities', priorities)
    params.set('ingredients', effectiveSelectedIds.join(','))
    router.push(`/resultados?${params.toString()}`)
  }

  const hasManualSearch = manualSearch.trim().length > 0
  const hasSelectedIngredients = selectedIngredients.length > 0
  const hasAnyInput = manualSearch.trim().length > 0 || manualSelectedIds.size > 0
  const ctaCopy = hasSelectedIngredients
    ? `Tomaremos ${selectedIngredients.length} ingrediente${selectedIngredients.length > 1 ? 's' : ''} principales y completaremos el resto con tus filtros actuales.`
    : 'Busca y agrega lo que tienes para calcular recetas reales.'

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
              <p className="page-kicker">Paso 2</p>
              <h1 className="screen-title">Tu nevera</h1>
            </div>
          </div>

          <AppBadge compact />
        </header>

        <section className="app-gutter inventory-flow animate-fade-in animate-fade-in-delay-1">
          <div className="inventory-search-hero">
            <label className="search-box inventory-manual-search inventory-manual-search--hero" htmlFor="search-manual-ingredients">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="search-box__icon"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="search-manual-ingredients"
                type="text"
                placeholder="Busca y agrega lo que tienes"
                value={manualSearch}
                onChange={(event) => setManualSearch(event.target.value)}
                className="search-input"
              />
            </label>

            <p className="inventory-pantry-note">{ASSUMED_PANTRY_COPY}</p>

            {hasManualSearch ? (
              manualCandidates.length > 0 ? (
                <div className="inventory-manual-results">
                  {manualCandidates.map((ingredient) => (
                    <button
                      key={ingredient.id}
                      type="button"
                      onClick={() => handleAddManualIngredient(ingredient.id)}
                      className="inventory-manual-option"
                      id={`manual-${ingredient.slug}`}
                    >
                      <span className="inventory-manual-option__name">{ingredient.name}</span>
                      <span className="inventory-manual-option__action">Agregar</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="inventory-manual-hint">
                  No encontramos una coincidencia clara. Prueba con otra palabra mas simple.
                </p>
              )
            ) : null}
          </div>

          {hasAnyInput ? (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleClear}
                className="btn-subtle"
              >
                Limpiar
              </button>
            </div>
          ) : null}

          <div className="inventory-block">
            <div className="section-header inventory-block__header">
              <div>
                <span className="section-label">Tu lista</span>
                <h2 className="section-title mt-1">Lo que vas sumando</h2>
              </div>
            </div>

            {hasSelectedIngredients ? (
              <div className="inventory-chip-list">
                {selectedIngredients.map((ingredient) => (
                  <button
                    key={ingredient.id}
                    type="button"
                    className="inventory-chip"
                    onClick={() => handleRemoveIngredient(ingredient.id)}
                    id={`selected-${ingredient.slug}`}
                  >
                    <span>{ingredient.name}</span>
                    <span className="inventory-chip__remove" aria-hidden="true">×</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="inventory-empty-state">
                <p className="inventory-empty-state__title">Empieza buscando arriba</p>
              </div>
            )}
          </div>

          {hasSelectedIngredients ? (
            <div className="inventory-block">
              <div className="section-header inventory-block__header inventory-block__header--split">
                <div>
                  <span className="section-label">En tiempo real</span>
                  <h2 className="section-title mt-1">Recetas que van apareciendo</h2>
                </div>
                <div className="inventory-preview-counts" aria-label="Resumen de recetas">
                  <span className="filter-pill filter-pill--accent">{liveResults.ready.length} listas</span>
                  <span className="filter-pill">{liveResults.almost.length} casi listas</span>
                </div>
              </div>

              {liveResults.ready.length === 0 && liveResults.almost.length === 0 ? (
                <div className="inventory-empty-state">
                  <p className="inventory-empty-state__title">Todavia no vemos una receta cercana</p>
                  <p className="inventory-empty-state__copy">
                    Sigue agregando ingredientes y aqui te iremos mostrando opciones en vivo.
                  </p>
                </div>
              ) : (
                <div className="inventory-preview-stack">
                  {liveReadyPreview.length > 0 ? (
                    <div className="inventory-preview-group">
                      <div className="inventory-preview-group__head">
                        <h3>Listas ahora</h3>
                        <span>{liveResults.ready.length}</span>
                      </div>
                      <div className="recipe-grid recipe-grid--browse">
                        {liveReadyPreview.map((matched) => (
                          <RecipeCard
                            key={matched.recipe.id}
                            matched={matched}
                            searchParams={previewParamsString}
                            variant="browse"
                          />
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {liveAlmostPreview.length > 0 ? (
                    <div className="inventory-preview-group">
                      <div className="inventory-preview-group__head">
                        <h3>Te falta poco</h3>
                        <span>{liveResults.almost.length}</span>
                      </div>
                      <div className="recipe-grid recipe-grid--browse">
                        {liveAlmostPreview.map((matched) => (
                          <RecipeCard
                            key={matched.recipe.id}
                            matched={matched}
                            searchParams={previewParamsString}
                            variant="browse"
                          />
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          ) : null}
        </section>

        <div className="app-gutter mt-auto animate-fade-in animate-fade-in-delay-3">
          <div className="cta-dock">
            <p className="cta-note">{ctaCopy}</p>
            <button
              id="btn-show-recipes"
              type="button"
              onClick={handleShowRecipes}
              disabled={!hasSelectedIngredients}
              className="btn-primary w-full py-4"
            >
              {!hasSelectedIngredients ? 'Escribe algo primero' : `Descubrir recetas (${selectedIngredients.length})`}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default function IngredientesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-xl">🥕 Cargando nevera...</div></div>}>
      <IngredientesContent />
    </Suspense>
  )
}
