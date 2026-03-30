import { describe, it, expect } from 'vitest'
import { calculateRecipeCost } from '@/lib/engines/cost'
import { SEED_RECIPES } from '@/lib/data/seed-recipes'
import { getIngredientMap } from '@/lib/data/seed-ingredients'

const ingredientMap = getIngredientMap()

describe('calculateRecipeCost', () => {
  it('calcula costo de huevos con pan correctamente', () => {
    const recipe = SEED_RECIPES.find((r) => r.slug === 'huevos-con-pan')!
    const result = calculateRecipeCost(recipe, ingredientMap)

    // 2 huevos ($700 c/u) + 2 tajadas pan ($250 c/u) + pantry items
    // = $1400 + $500 + ~$200 pantry = ~$2100
    expect(result.totalCostCOP).toBeGreaterThan(1500)
    expect(result.totalCostCOP).toBeLessThan(3000)
    expect(result.costPerServingCOP).toBe(result.totalCostCOP) // 1 porción
  })

  it('divide costo por porciones correctamente', () => {
    const recipe = SEED_RECIPES.find((r) => r.slug === 'tostadas-francesas')!
    const result = calculateRecipeCost(recipe, ingredientMap)

    // 2 porciones
    expect(result.costPerServingCOP).toBe(Math.round(result.totalCostCOP / 2))
  })

  it('devuelve desglose por ingrediente', () => {
    const recipe = SEED_RECIPES.find((r) => r.slug === 'arepa-con-queso')!
    const result = calculateRecipeCost(recipe, ingredientMap)

    expect(result.ingredientCosts.length).toBeGreaterThan(0)
    
    const arepaCost = result.ingredientCosts.find((c) => c.ingredientId === 'ing-arepa')
    expect(arepaCost).toBeDefined()
    expect(arepaCost!.costCOP).toBe(500) // 1 arepa × $500
  })

  it('maneja recetas con ingredientes que no existen sin fallar', () => {
    const fakeRecipe = {
      ...SEED_RECIPES[0],
      ingredients: [
        { ingredientId: 'ing-no-existe', quantity: 1, unit: 'unidad', isOptional: false },
      ],
    }
    const result = calculateRecipeCost(fakeRecipe, ingredientMap)
    expect(result.totalCostCOP).toBe(0)
  })
})
