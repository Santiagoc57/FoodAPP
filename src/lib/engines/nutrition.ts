import type { Recipe } from '@/types/recipe'
import type { Ingredient } from '@/types/ingredient'
import { convertToGrams } from '@/lib/utils/units'

export type SatietyLabel = 'baja' | 'media' | 'alta'

export interface NutritionResult {
  totalKcal: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  kcalPerServing: number
  proteinPerServing: number
  carbsPerServing: number
  fatPerServing: number
  satietyLabel: SatietyLabel
}

/**
 * Calcula la información nutricional estimada de una receta.
 *
 * Lógica:
 * 1. Para cada ingrediente, convertir su cantidad a gramos
 * 2. Calcular kcal, proteína, carbos y grasa basados en valores per 100g
 * 3. Sumar todo, dividir por porciones
 * 4. Calcular etiqueta de saciedad
 */
export function calculateNutrition(
  recipe: Recipe,
  ingredientMap: Map<string, Ingredient>
): NutritionResult {
  let totalKcal = 0
  let totalProtein = 0
  let totalCarbs = 0
  let totalFat = 0

  for (const ri of recipe.ingredients) {
    const ingredient = ingredientMap.get(ri.ingredientId)
    if (!ingredient) continue

    const grams = convertToGrams(ri.quantity, ri.unit, ingredient)
    const factor = grams / 100

    totalKcal += ingredient.kcalPer100g * factor
    totalProtein += ingredient.proteinPer100g * factor
    totalCarbs += ingredient.carbsPer100g * factor
    totalFat += ingredient.fatPer100g * factor
  }

  const servings = recipe.servings
  const proteinPerServing = totalProtein / servings

  return {
    totalKcal: Math.round(totalKcal),
    totalProtein: Math.round(totalProtein),
    totalCarbs: Math.round(totalCarbs),
    totalFat: Math.round(totalFat),
    kcalPerServing: Math.round(totalKcal / servings),
    proteinPerServing: Math.round(proteinPerServing),
    carbsPerServing: Math.round(totalCarbs / servings),
    fatPerServing: Math.round(totalFat / servings),
    satietyLabel: getSatietyLabel(proteinPerServing, totalKcal / servings),
  }
}

/**
 * Etiqueta de saciedad simple basada en proteína y calorías por porción.
 *
 * - Alta: >= 20g proteína O >= 500 kcal
 * - Media: >= 10g proteína O >= 300 kcal
 * - Baja: resto
 */
function getSatietyLabel(proteinPerServing: number, kcalPerServing: number): SatietyLabel {
  if (proteinPerServing >= 20 || kcalPerServing >= 500) return 'alta'
  if (proteinPerServing >= 10 || kcalPerServing >= 300) return 'media'
  return 'baja'
}
