'use client'

import Link from 'next/link'
import type { MatchedRecipe } from '@/types/matching'
import { formatCOP, formatKcal, formatTime } from '@/lib/utils/format'
import { PRIORITY_LABELS, PRIORITY_EMOJI } from '@/lib/utils/constants'
import { getIngredientById } from '@/lib/data/seed-ingredients'

interface RecipeCardProps {
  matched: MatchedRecipe
  searchParams?: string
}

export function RecipeCard({ matched, searchParams }: RecipeCardProps) {
  const { recipe, category, missingIngredients, costPerServingCOP, kcalPerServing } = matched
  const detailUrl = `/receta/${recipe.slug}${searchParams ? `?${searchParams}` : ''}`

  return (
    <Link href={detailUrl} className="recipe-card mb-5 block animate-fade-in" id={`recipe-${recipe.slug}`}>
      <div className="relative">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          className="w-full aspect-[4/3] object-cover"
          loading="lazy"
        />
        
        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {category === 'ready' && (
            <span className="stat-pill" style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(8px)' }}>
              <span className="text-xl leading-none">✅</span> Listo para cocinar
            </span>
          )}
          {category === 'almost' && (
             <span className="stat-pill" style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(8px)' }}>
             <span className="text-xl leading-none">🔶</span> Faltan ingredientes
           </span>
          )}
        </div>
        
        {/* Save Icon (Mock) */}
        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-400 hover:text-red-500 transition-colors">
          ♥
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>
          {recipe.title}
        </h3>
        
        <p className="text-sm line-clamp-2 mb-4" style={{ color: 'var(--text-secondary)' }}>
          {recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)} • {missingIngredients.length === 0 ? 'Tienes todo 😎' : `Te falta ${missingIngredients.length} ingrediente${missingIngredients.length > 1 ? 's' : ''}`}
        </p>

        {/* Stats row */}
        <div className="flex items-center justify-between text-xs font-semibold mb-4" style={{ color: 'var(--text-secondary)' }}>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[1.2rem] leading-none text-red-500">⏰</span>
            <span>{formatTime(recipe.prepTimeMinutes)}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[1.2rem] leading-none text-amber-500">💰</span>
            <span>{formatCOP(costPerServingCOP)}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[1.2rem] leading-none text-orange-500">🔥</span>
            <span>{formatKcal(kcalPerServing)}</span>
          </div>
        </div>

        {/* Priority tags (if any) */}
        <div className="flex flex-wrap gap-1.5">
          {recipe.priorityTags.map((tag) => (
             <span key={tag} className={`chip text-[10px] tag-${tag}`} style={{ padding: '4px 8px' }}>
              {PRIORITY_EMOJI[tag]} {PRIORITY_LABELS[tag]}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
