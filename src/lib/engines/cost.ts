import type { Recipe } from '@/types/recipe'
import type { Ingredient } from '@/types/ingredient'
import { convertToBaseUnits } from '@/lib/utils/units'

export interface CostResult {
  totalCostCOP: number
  costPerServingCOP: number
  ingredientCosts: Array<{
    ingredientId: string
    name: string
    costCOP: number
  }>
}

/**
 * Calcula el costo estimado de una receta basado en precios unitarios de ingredientes.
 *
 * Lógica:
 * 1. Para cada ingrediente de la receta, calcular cuántas unidades base se usan
 * 2. Multiplicar por el precio por unidad base
 * 3. Sumar todo y dividir por porciones
 */
export function calculateRecipeCost(
  recipe: Recipe,
  ingredientMap: Map<string, Ingredient>
): CostResult {
  const ingredientCosts: CostResult['ingredientCosts'] = []
  let totalCost = 0

  for (const ri of recipe.ingredients) {
    const ingredient = ingredientMap.get(ri.ingredientId)
    if (!ingredient) continue

    // Ingredientes pantry base tienen costo casi nulo, pero lo incluimos
    const baseUnits = convertToBaseUnits(ri.quantity, ri.unit, ingredient)
    const cost = baseUnits * ingredient.pricePerUnit

    ingredientCosts.push({
      ingredientId: ri.ingredientId,
      name: ingredient.name,
      costCOP: Math.round(cost),
    })

    totalCost += cost
  }

  return {
    totalCostCOP: Math.round(totalCost),
    costPerServingCOP: Math.round(totalCost / recipe.servings),
    ingredientCosts,
  }
}
