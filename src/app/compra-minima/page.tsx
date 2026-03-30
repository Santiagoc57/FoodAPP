'use client'

import { useMemo, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { matchRecipes, generateShoppingList } from '@/lib/engines/matching'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'
import { getIngredientMap } from '@/lib/data/seed-ingredients'
import { formatCOP } from '@/lib/utils/format'
import type { PriorityTag } from '@/types/recipe'
import type { MatchInput } from '@/types/matching'

function CompraContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const meal = searchParams.get('meal') || undefined
  const priorities = (searchParams.get('priorities') || '').split(',').filter(Boolean) as PriorityTag[]
  const ingredientIds = (searchParams.get('ingredients') || '').split(',').filter(Boolean)

  const ingredientMap = useMemo(() => getIngredientMap(), [])

  const { shoppingList, totalUnlocks, totalEstCost } = useMemo(() => {
    const input: MatchInput = {
      selectedIngredientIds: ingredientIds,
      mealType: meal,
      priorities,
    }
    const results = matchRecipes(input, getPublishedRecipes(), ingredientMap)
    const list = generateShoppingList(results, ingredientMap)
    const unlocks = list.reduce((sum, item) => sum + item.unlocksRecipes, 0)
    const estCost = list.reduce((sum, item) => sum + item.ingredient.pricePerUnit, 0)
    return { shoppingList: list, totalUnlocks: unlocks, totalEstCost: estCost }
  }, [ingredientIds, meal, priorities, ingredientMap])

  return (
    <main className="min-h-screen px-5 pt-10 pb-nav bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="btn-icon bg-white text-gray-800 shadow-sm border border-gray-100" id="btn-back">
            ←
          </button>
          <div>
            <h1 className="text-[1.375rem] font-bold text-gray-900">Carrito</h1>
            <p className="text-xs text-gray-500">
              Compra mínima
            </p>
          </div>
        </div>
        <span className="text-xl">🛒</span>
      </div>

      {shoppingList.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[24px] shadow-sm animate-fade-in border border-gray-100">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-xl font-bold mb-2">¡Todo listo!</h2>
          <p className="text-sm text-gray-500">
            Tienes todos los ingredientes<br/>para las recetas.
          </p>
        </div>
      ) : (
        <div className="animate-fade-in">
          {/* Summary card */}
          <div className="bg-white rounded-[24px] p-6 mb-6 text-center shadow-lg shadow-gray-100 border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full -mr-10 -mt-10 blur-2xl"></div>
            
            <p className="text-2xl font-black text-gray-900 mb-1 relative z-10">
              {formatCOP(totalEstCost)} <span className="text-sm font-medium text-gray-400">aprox.</span>
            </p>
            <p className="text-sm text-gray-500 mb-4 relative z-10">
              Costo estimado de {shoppingList.length} ingrediente{shoppingList.length !== 1 ? 's' : ''}
            </p>
            
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-xs font-bold border border-green-100 relative z-10">
              ✨ Desbloquea hasta {totalUnlocks} recetas
            </div>
          </div>

          <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-4 px-1">
            Lista inteligente
          </h3>

          {/* Shopping list */}
          <div className="space-y-3">
            {shoppingList.map((item, index) => (
              <div
                key={item.ingredient.id}
                className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-gray-100 animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s`, opacity: 0 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-sm font-bold border border-orange-100">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-base font-bold text-gray-900 leading-tight mb-0.5">
                      {item.ingredient.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatCOP(item.ingredient.pricePerUnit)} c/u
                    </p>
                  </div>
                </div>
                
                <div className="text-right flex flex-col items-end">
                  <span className="text-xs font-bold text-gray-900 bg-gray-100 px-2.5 py-1 rounded-md mb-1">
                    x1
                  </span>
                  <span className="text-[10px] font-semibold text-orange-600">
                    +{item.unlocksRecipes} recetas
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <button className="btn-primary w-full py-4 text-base shadow-lg shadow-orange-500/30 mt-8 mb-4">
            Marcar como comprado
          </button>
        </div>
      )}
    </main>
  )
}

export default function CompraMinima() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-xl">🛒 Calculando...</div></div>}>
      <CompraContent />
    </Suspense>
  )
}
