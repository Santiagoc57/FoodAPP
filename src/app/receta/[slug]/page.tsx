'use client'

import { Suspense, useMemo, useRef, type TouchEvent } from 'react'
import Link from 'next/link'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { getPublishedRecipes, getRecipeBySlug } from '@/lib/data/seed-recipes'
import { getIngredientById, getIngredientMap } from '@/lib/data/seed-ingredients'
import { calculateRecipeCost } from '@/lib/engines/cost'
import { calculateNutrition } from '@/lib/engines/nutrition'
import { getRecipeFamilyVariants, getRecipeVariationDisplayLabel } from '@/lib/recipes/editorial'
import { formatCOP, formatKcal, formatTime } from '@/lib/utils/format'

function formatUpgradeFragment(value: string): string {
  return value
    .trim()
    .replace(/\.$/, '')
    .replace(/^Si quieres [^,]+,\s*/i, '')
    .replace(/^./, (match) => match.toLowerCase())
}

function formatUpgradeSummary(tips: Array<{ tip: string }>): string {
  const fragments = tips.map((tip) => formatUpgradeFragment(tip.tip))

  if (fragments.length === 0) return ''
  const summary = fragments.join('; ')
  return `${summary.replace(/^./u, (match) => match.toLocaleUpperCase('es-CO'))}.`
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
  const publishedRecipes = useMemo(() => getPublishedRecipes(), [])
  const familyVariants = useMemo(() => (
    recipe ? getRecipeFamilyVariants(recipe, publishedRecipes) : []
  ), [publishedRecipes, recipe])
  const detailQuery = searchParams.toString()
  const swipeStartX = useRef<number | null>(null)
  const swipeStartY = useRef<number | null>(null)
  const heroImageUrls = useMemo(() => {
    if (!recipe) return []

    const urls = [recipe.imageUrl]
    const secondaryVariant = familyVariants.find((variant) => (
      variant.slug !== recipe.slug && variant.imageUrl !== recipe.imageUrl
    ))

    if (secondaryVariant?.imageUrl) {
      urls.push(secondaryVariant.imageUrl)
    }

    return urls.slice(0, 2)
  }, [familyVariants, recipe])
  const heroImageAlts = useMemo(() => {
    if (!recipe) return []

    const alts = [recipe.title]
    const secondaryVariant = familyVariants.find((variant) => (
      variant.slug !== recipe.slug && variant.imageUrl !== recipe.imageUrl
    ))

    if (secondaryVariant?.title) {
      alts.push(secondaryVariant.title)
    }

    return alts.slice(0, 2)
  }, [familyVariants, recipe])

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

  const getRecipeDetailHref = (variantSlug: string): string => (
    `/receta/${variantSlug}${detailQuery ? `?${detailQuery}` : ''}`
  )
  const tiktokPreparationsHref = `https://www.tiktok.com/search?q=${encodeURIComponent(`${recipe.title} receta`)}`

  const navigateToVariantOffset = (offset: number) => {
    if (familyVariants.length <= 1) return

    const activeVariantIndex = familyVariants.findIndex((variant) => variant.slug === recipe.slug)
    const currentIndex = activeVariantIndex >= 0 ? activeVariantIndex : 0
    const nextIndex = (currentIndex + offset + familyVariants.length) % familyVariants.length
    const nextVariant = familyVariants[nextIndex]

    if (!nextVariant || nextVariant.slug === recipe.slug) return

    router.push(getRecipeDetailHref(nextVariant.slug))
  }

  const handleVariantTouchStart = (event: TouchEvent<HTMLElement>) => {
    if (familyVariants.length <= 1) return

    const touch = event.touches[0]
    swipeStartX.current = touch.clientX
    swipeStartY.current = touch.clientY
  }

  const handleVariantTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (familyVariants.length <= 1 || swipeStartX.current === null || swipeStartY.current === null) return

    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - swipeStartX.current
    const deltaY = touch.clientY - swipeStartY.current

    swipeStartX.current = null
    swipeStartY.current = null

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return

    navigateToVariantOffset(deltaX > 0 ? 1 : -1)
  }

  const ingredientGroups = recipe.ingredients.map((item) => {
    const ingredient = getIngredientById(item.ingredientId)
    const isPantry = ingredient?.isPantryBase ?? false
    const isAvailable = isPantry || selectedSet.has(item.ingredientId)
    return { ...item, ingredient, isPantry, isAvailable }
  })

  const visibleIngredientGroups = ingredientGroups.filter((group) => !group.isPantry)
  const requiredVisibleIngredientGroups = visibleIngredientGroups.filter((group) => !group.isOptional)
  const missingVisibleIngredientIds = requiredVisibleIngredientGroups
    .filter((group) => !group.isAvailable)
    .map((group) => group.ingredientId)
  const shoppingIngredientIds = missingVisibleIngredientIds.length > 0
    ? missingVisibleIngredientIds
    : requiredVisibleIngredientGroups.map((group) => group.ingredientId)

  const handleAddIngredientsToList = () => {
    if (shoppingIngredientIds.length === 0) return

    const params = new URLSearchParams(detailQuery)
    params.set('shopping', Array.from(new Set(shoppingIngredientIds)).join(','))

    router.push(`/compra-minima?${params.toString()}`)
  }

  return (
    <main
      className="detail-page"
      onTouchStart={handleVariantTouchStart}
      onTouchEnd={handleVariantTouchEnd}
    >
      <div className={`detail-hero${heroImageUrls.length > 1 ? ' detail-hero--gallery' : ''}`}>
        {heroImageUrls.length > 1 ? (
          <div className="detail-hero__gallery" aria-label={`Fotos de ${recipe.title}`}>
            {heroImageUrls.map((imageUrl, index) => (
              <img
                key={`${recipe.slug}-${imageUrl}`}
                className="detail-hero__image"
                src={imageUrl}
                alt={heroImageAlts[index] ?? recipe.title}
              />
            ))}
          </div>
        ) : (
          <img
            className="detail-hero__image"
            src={recipe.imageUrl}
            alt={recipe.title}
          />
        )}

        <div className="detail-toolbar">
          <button
            type="button"
            onClick={() => router.back()}
            className="detail-toolbar__button"
            aria-label="Volver"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button type="button" className="detail-toolbar__button detail-toolbar__button--favorite" aria-label="Guardar">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 20.35l-1.2-1.08C6.54 15.42 3.75 12.9 3.75 9.82 3.75 7.3 5.72 5.35 8.22 5.35c1.41 0 2.76.66 3.63 1.7.87-1.04 2.22-1.7 3.63-1.7 2.5 0 4.47 1.95 4.47 4.47 0 3.08-2.79 5.6-7.05 9.45L12 20.35z" />
            </svg>
          </button>
        </div>

        {familyVariants.length > 1 ? (
          <nav className="recipe-variant-dots" aria-label={`Variantes de ${recipe.familyLabel ?? recipe.title}`}>
            {familyVariants.map((variant, index) => {
              const isActive = variant.slug === recipe.slug

              return (
                <Link
                  key={variant.id}
                  href={getRecipeDetailHref(variant.slug)}
                  className={`recipe-variant-dot ${isActive ? 'recipe-variant-dot--active' : ''}`}
                  aria-label={`${index + 1}. ${variant.title}`}
                  aria-current={isActive ? 'page' : undefined}
                  title={getRecipeVariationDisplayLabel(variant)}
                >
                  {index + 1}
                </Link>
              )
            })}
          </nav>
        ) : null}
      </div>

      <section className="detail-panel">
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
              <span className="nutrition-card__label">Proteína</span>
              <span className="nutrition-card__value">{Math.round(nutrition.proteinPerServing)}g</span>
            </div>
            <div className="nutrition-card">
              <span className="nutrition-card__label">Grasa</span>
              <span className="nutrition-card__value">{Math.round(nutrition.fatPerServing)}g</span>
            </div>
            <div className="nutrition-card">
              <span className="nutrition-card__label">Carbo</span>
              <span className="nutrition-card__value">{Math.round(nutrition.carbsPerServing)}g</span>
            </div>
            <div className="nutrition-card">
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

          <ul className="ingredient-bullet-list">
            {visibleIngredientGroups.map((group) => {
              const label = group.ingredient?.name ?? group.ingredientId

              return (
                <li
                  key={group.ingredientId}
                  className="ingredient-bullet-list__item"
                >
                  <span className="ingredient-bullet-list__name">{label}</span>
                  <span className="ingredient-bullet-list__meta">
                    {' '}· {group.quantity} {group.unit}{group.isOptional ? ' opcional' : ''}
                  </span>
                </li>
              )
            })}
          </ul>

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
                  <p className="instruction-step__copy">{step.replace(/^\d+\.\s*/, '')}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {recipe.upgradeTips && recipe.upgradeTips.length > 0 ? (
          <section className="detail-content-section">
            <div className="detail-divider-title">
              <h2 className="detail-section-title">Para que quede más rico</h2>
              <div className="detail-divider-title__line" />
            </div>

            <p className="upgrade-summary-copy">
              {formatUpgradeSummary(recipe.upgradeTips)}
            </p>
          </section>
        ) : null}

        <div className="recipe-detail-actions">
          <button
            type="button"
            onClick={handleAddIngredientsToList}
            className="btn-primary ingredient-list-action"
            disabled={shoppingIngredientIds.length === 0}
          >
            <svg
              className="recipe-action-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 6h13" />
              <path d="M8 12h13" />
              <path d="M8 18h13" />
              <path d="M3 6h.01" />
              <path d="M3 12h.01" />
              <path d="M3 18h.01" />
            </svg>
            Añadir a mi lista
          </button>
          <a
            href={tiktokPreparationsHref}
            className="recipe-preparation-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver preparaciones de ${recipe.title} en TikTok`}
          >
            <svg
              className="recipe-action-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M10 8.75v6.5L15.5 12 10 8.75z" />
            </svg>
            Ver preparaciones
          </a>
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
