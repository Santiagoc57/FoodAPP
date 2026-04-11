'use client'

import Link from 'next/link'
import type { MatchedRecipe } from '@/types/matching'
import { getIngredientMap } from '@/lib/data/seed-ingredients'
import { formatCOP, formatKcal, formatTime } from '@/lib/utils/format'
import { PRIORITY_LABELS, PRIORITY_EMOJI } from '@/lib/utils/constants'
import type { PriorityTag } from '@/types/recipe'

interface RecipeCardProps {
  matched: MatchedRecipe
  searchParams?: string
  variant?: 'default' | 'browse'
}

const ingredientMap = getIngredientMap()
const PRIORITY_ORDER: PriorityTag[] = ['quick', 'healthy', 'cheap', 'filling']

function getFeaturedPriority(priorityTags: PriorityTag[]): PriorityTag {
  for (const priority of PRIORITY_ORDER) {
    if (priorityTags.includes(priority)) return priority
  }

  return priorityTags[0] ?? 'quick'
}

export function RecipeCard({ matched, searchParams, variant = 'default' }: RecipeCardProps) {
  const { recipe, category, missingIngredients, costPerServingCOP, kcalPerServing } = matched
  const detailUrl = `/receta/${recipe.slug}${searchParams ? `?${searchParams}` : ''}`
  const compactKcal = `${Math.round(kcalPerServing)}k`
  const featuredPriority = getFeaturedPriority(recipe.priorityTags)
  const familyCopy = recipe.familyLabel
  const variationCopy = recipe.variationLabel
  const missingNames = missingIngredients
    .slice(0, 2)
    .map((id) => ingredientMap.get(id)?.name ?? id)

  const statusCopy = category === 'ready'
    ? 'Tienes todo listo para cocinarla hoy.'
    : `Te falta${missingIngredients.length > 1 ? 'n' : ''} ${missingIngredients.length} ingrediente${missingIngredients.length > 1 ? 's' : ''}${missingNames.length > 0 ? `: ${missingNames.join(', ')}` : ''}.`

  if (variant === 'browse') {
    return (
      <Link href={detailUrl} className="recipe-card recipe-card--compact animate-fade-in" id={`recipe-${recipe.slug}`}>
        <div className="recipe-card__media recipe-card__media--compact">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            loading="lazy"
          />

          <div className="recipe-card__top-badges">
            <span className="recipe-badge">⏱ {formatTime(recipe.prepTimeMinutes)}</span>
            <span
              className="preview-card__priority-badge preview-card__priority-badge--small"
              aria-label={PRIORITY_LABELS[featuredPriority]}
              title={PRIORITY_LABELS[featuredPriority]}
            >
              {PRIORITY_EMOJI[featuredPriority]}
            </span>
          </div>
        </div>

        <div className="recipe-card__body recipe-card__body--compact">
          <div>
            <h3 className="recipe-card__title">{recipe.title}</h3>
          </div>

          <div className="recipe-card__browse-stats">
            <span className="stat-pill">🔥 {compactKcal}</span>
            <span className="stat-pill">💸 {formatCOP(costPerServingCOP)}</span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={detailUrl} className="recipe-card animate-fade-in" id={`recipe-${recipe.slug}`}>
      <div className="recipe-card__media">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          loading="lazy"
        />

        <div className="recipe-card__top-badges">
          <span className={`recipe-badge ${category === 'ready' ? 'recipe-badge--ready' : 'recipe-badge--almost'}`}>
            {category === 'ready' ? '✓ Lista' : `+${missingIngredients.length} falta${missingIngredients.length > 1 ? 'n' : ''}`}
          </span>
          <span className="recipe-card__save" aria-hidden="true">♡</span>
        </div>

        <div className="recipe-card__rating">
          <span className="recipe-badge recipe-badge--rating">
            🍽 {recipe.servings}
          </span>
        </div>
      </div>

      <div className="recipe-card__body">
        <div>
          {familyCopy ? (
            <p className="recipe-card__family">{familyCopy}</p>
          ) : null}
          <h3 className="recipe-card__title">{recipe.title}</h3>
          {variationCopy ? (
            <p className="recipe-card__variation">{variationCopy}</p>
          ) : null}
          <p className="recipe-card__meta">
            {recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)} · {statusCopy}
          </p>
        </div>

        <div className="recipe-card__stats">
          <span className="filter-pill">⏱ {formatTime(recipe.prepTimeMinutes)}</span>
          <span className="filter-pill">💸 {formatCOP(costPerServingCOP)}</span>
          <span className="filter-pill">🔥 {formatKcal(kcalPerServing)}</span>
        </div>

        <div className="recipe-card__footer">
          <div className="recipe-card__stats">
            {recipe.priorityTags.slice(0, 3).map((tag) => (
              <span key={tag} className="filter-pill filter-pill--accent">
                {PRIORITY_EMOJI[tag]} {PRIORITY_LABELS[tag]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
