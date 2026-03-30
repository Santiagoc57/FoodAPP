'use client'

import { useMemo, Suspense } from 'react'
import { useRouter, useSearchParams, useParams } from 'next/navigation'
import { getRecipeBySlug } from '@/lib/data/seed-recipes'
import { getIngredientMap, getIngredientById } from '@/lib/data/seed-ingredients'
import { calculateRecipeCost } from '@/lib/engines/cost'
import { calculateNutrition } from '@/lib/engines/nutrition'
import { formatCOP, formatKcal, formatTime } from '@/lib/utils/format'
import { PRIORITY_LABELS, PRIORITY_EMOJI, MEAL_TYPE_LABELS, MEAL_TYPE_EMOJI } from '@/lib/utils/constants'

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
      <main className="min-h-screen flex items-center justify-center p-5">
        <div className="text-center">
          <div className="text-6xl mb-4">🤷</div>
          <h1 className="text-2xl font-bold mb-2">Receta no encontrada</h1>
          <button onClick={() => router.back()} className="btn-primary mt-4">Volver</button>
        </div>
      </main>
    )
  }

  const cost = calculateRecipeCost(recipe, ingredientMap)
  const nutrition = calculateNutrition(recipe, ingredientMap)

  const ingredientGroups = recipe.ingredients.map((ri) => {
    const ingredient = getIngredientById(ri.ingredientId)
    const isPantry = ingredient?.isPantryBase ?? false
    const isAvailable = isPantry || selectedSet.has(ri.ingredientId)
    return { ...ri, ingredient, isPantry, isAvailable }
  })

  const missingCount = ingredientGroups.filter((g) => !g.isAvailable && !g.isPantry && !g.isOptional).length

  return (
    <main className="min-h-screen bg-gray-100">
      {/* Hero Image */}
      <div className="relative w-full h-[45vh]">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10" />
        
        {/* Top Floating Nav */}
        <div className="absolute top-0 left-0 right-0 p-5 pt-[env(safe-area-inset-top)] flex justify-between items-center z-10">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-md flex items-center justify-center shadow-sm text-gray-800"
            aria-label="Volver"
          >
            ←
          </button>
          <button
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg text-red-500"
            aria-label="Guardar"
          >
            ♥
          </button>
        </div>
      </div>

      {/* Slide-up Sheet Content */}
      <div className="detail-sheet shadow-sheet mx-auto max-w-[430px]">
        {/* Soft handle indicator */}
        <div className="sheet-handle" />

        <div className="animate-fade-in">
          {/* Tags */}
          <div className="flex items-center gap-2 mb-3">
            <span className="stat-pill border bg-amber-50 text-amber-600 border-amber-200">
              {MEAL_TYPE_EMOJI[recipe.mealType]} {MEAL_TYPE_LABELS[recipe.mealType]}
            </span>
            <span className="stat-pill border bg-gray-50 text-gray-500 border-gray-200 capitalize">
              {recipe.difficulty}
            </span>
            {recipe.priorityTags.map(tag => (
              <span key={tag} className="stat-pill border bg-orange-50 text-orange-600 border-orange-200">
                {PRIORITY_EMOJI[tag]} {PRIORITY_LABELS[tag]}
              </span>
            ))}
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight mb-2 leading-tight">
            {recipe.title}
          </h1>

          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Una deliciosa selección para preparar tus platillos favoritos. {missingCount > 0 
              ? `Te falta${missingCount > 1 ? 'n' : ''} ${missingCount} ingrediente${missingCount > 1 ? 's' : ''}.` 
              : 'Tienes todos los ingredientes en casa.'}
          </p>

          {/* Key Stats Row */}
          <div className="flex items-center justify-between mb-8 px-4 py-2 border-y border-gray-100">
            <div className="flex flex-col items-center">
              <span className="text-2xl text-rose-500 mb-1">⏱️</span>
              <span className="text-xs font-semibold">{formatTime(recipe.prepTimeMinutes)}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl text-amber-500 mb-1">💰</span>
              <span className="text-xs font-semibold">{formatCOP(cost.costPerServingCOP)}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl text-orange-500 mb-1">🔥</span>
              <span className="text-xs font-semibold">{formatKcal(nutrition.kcalPerServing)}</span>
            </div>
          </div>

          {/* Horizontal Ingredients */}
          <div className="mb-8">
            <h2 className="text-lg font-bold mb-4">Ingredientes</h2>
            <div className="flex overflow-x-auto gap-4 pb-2 snap-x -mx-5 px-5" style={{ scrollbarWidth: 'none' }}>
              {ingredientGroups.map((g) => (
                <div key={g.ingredientId} className="flex flex-col items-center min-w-[70px] snap-start">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-2 flex-shrink-0 
                    ${g.isAvailable ? 'bg-orange-50 border border-orange-100' : 'bg-gray-100 border border-gray-200 opacity-60 relative'}`}>
                    <span className="text-2xl">{g.ingredient?.category === 'proteína' ? '🥩' : g.ingredient?.category === 'vegetal' ? '🥬' : g.ingredient?.category === 'fruta' ? '🍎' : '🍽️'}</span>
                    {!g.isAvailable && !g.isPantry && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
                        +
                      </span>
                    )}
                  </div>
                  <span className={`text-[11px] text-center font-medium leading-tight ${!g.isAvailable && !g.isPantry ? 'text-gray-400' : 'text-gray-800'}`}>
                    {g.ingredient?.name || g.ingredientId}
                  </span>
                  <span className="text-[10px] text-gray-500 mt-0.5">
                    {g.quantity} {g.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="mb-8">
            <h2 className="text-lg font-bold mb-4">Instrucciones</h2>
            <div className="flex flex-col gap-4">
              {recipe.instructionsMd.split('\n').filter(Boolean).map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  <p className="text-[14px] text-gray-600 leading-relaxed pt-1.5">
                    {step.replace(/^\d+\.\s*/, '')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Fixed Start Cooking Button (Floating within sheet context) */}
          <button className="btn-primary w-full py-4 text-base shadow-lg shadow-orange-500/30 sticky bottom-4 z-20">
            {missingCount > 0 ? 'Añadir al carrito 🛒' : 'Empezar a cocinar 👨‍🍳'}
          </button>
        </div>
      </div>
    </main>
  )
}

export default function RecetaDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="text-xl">🍳 Preparando...</div></div>}>
      <RecetaDetailContent />
    </Suspense>
  )
}
