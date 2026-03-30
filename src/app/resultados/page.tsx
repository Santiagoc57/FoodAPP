'use client'

import { useMemo, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { matchRecipes } from '@/lib/engines/matching'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'
import { getIngredientMap } from '@/lib/data/seed-ingredients'
import { RecipeCard } from '@/components/recipe/RecipeCard'
import type { PriorityTag } from '@/types/recipe'
import type { MatchInput } from '@/types/matching'

function ResultadosContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const meal = searchParams.get('meal') || undefined
  const priorities = (searchParams.get('priorities') || '').split(',').filter(Boolean) as PriorityTag[]
  const ingredientIds = (searchParams.get('ingredients') || '').split(',').filter(Boolean)

  const results = useMemo(() => {
    const input: MatchInput = {
      selectedIngredientIds: ingredientIds,
      mealType: meal,
      priorities,
    }
    return matchRecipes(input, getPublishedRecipes(), getIngredientMap())
  }, [ingredientIds, meal, priorities])

  const totalResults = results.ready.length + results.almost.length
  const paramsString = searchParams.toString()
  const shoppingUrl = `/compra-minima?${paramsString}`

  return (
    <main className="min-h-screen px-5 pt-10 pb-nav">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button onClick={() => router.back()} className="btn-icon" id="btn-back" aria-label="Volver">
          ←
        </button>
        <div>
          <h1 className="text-[1.375rem] font-bold">Recetas</h1>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {totalResults} opción{totalResults !== 1 ? 'es' : ''} para ti
          </p>
        </div>
      </div>

      {totalResults === 0 ? (
        <div className="text-center py-20 animate-fade-in">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-xl font-bold mb-2">Sin resultados</h2>
          <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
            Intenta seleccionar más ingredientes<br/>o cambia tus filtros.
          </p>
          <button onClick={() => router.back()} className="btn-primary">
            Editar carrito
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {/* La puedes hacer ya */}
          {results.ready.length > 0 && (
            <section className="animate-fade-in">
              <h2 className="section-title">
                <span className="text-xl">🙌</span> Listas para cocinar
              </h2>
              <div className="flex flex-col gap-1">
                {results.ready.map((m) => (
                  <RecipeCard key={m.recipe.id} matched={m} searchParams={paramsString} />
                ))}
              </div>
            </section>
          )}

          {/* Te falta poco */}
          {results.almost.length > 0 && (
            <section className="animate-fade-in animate-fade-in-delay-1">
              <h2 className="section-title">
                <span className="text-xl">🛒</span> Te falta poco
              </h2>
              <div className="flex flex-col gap-1">
                {results.almost.map((m) => (
                  <RecipeCard key={m.recipe.id} matched={m} searchParams={paramsString} />
                ))}
              </div>

              {/* Shopping list CTA */}
              <Link href={shoppingUrl} className="btn-primary w-full mt-2 justify-center pb-[#14px]" id="btn-shopping"
                    style={{ background: 'var(--bg-secondary)', color: 'var(--accent-primary)', border: '1.5px solid var(--accent-primary)', boxShadow: 'none' }}>
                Ver lista de compra mínima
              </Link>
            </section>
          )}
        </div>
      )}
    </main>
  )
}

export default function ResultadosPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-xl">🍳 Buscando recetas...</div></div>}>
      <ResultadosContent />
    </Suspense>
  )
}
