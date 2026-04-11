import type { Recipe, PriorityTag } from '@/types/recipe'
import type { Ingredient } from '@/types/ingredient'
import type { MatchedRecipe, MatchCategory, MatchResult, MatchInput } from '@/types/matching'
import { calculateRecipeCost } from './cost'
import { calculateNutrition } from './nutrition'
import { SCORE_WEIGHTS, NORMALIZATION } from '@/lib/utils/constants'
import { selectBestMatchedRecipeFamilyEntries } from '@/lib/recipes/editorial'

/**
 * Motor de matching principal.
 * Compara ingredientes seleccionados contra recetas y devuelve resultados clasificados.
 *
 * Reglas:
 * - Ingredientes con isPantryBase=true NO cuentan como faltantes
 * - "La puedes hacer ya": tiene todos los ingredientes principales
 * - "Te falta poco": faltan 1 o 2 ingredientes principales
 * - Más de 2 faltantes: no se muestra en resultados principales
 */
export function matchRecipes(
  input: MatchInput,
  recipes: Recipe[],
  ingredientMap: Map<string, Ingredient>
): MatchResult {
  const selectedSet = new Set(input.selectedIngredientIds)
  const allMatched: MatchedRecipe[] = []

  for (const recipe of recipes) {
    // Filtrar por tipo de comida si se especificó
    if (input.mealType) {
      if (input.mealType === 'soup') {
        if (!/sopa|crema|caldo|sancocho/i.test(recipe.title)) continue
      } else if (input.mealType === 'salad') {
        if (!/ensalada/i.test(recipe.title)) continue
      } else if (recipe.mealType !== input.mealType) {
        continue
      }
    }
    if (!recipe.isPublished) continue

    const { matched, missing, category } = classifyRecipe(recipe, selectedSet, ingredientMap)

    // No incluir recetas con más de 2 faltantes
    if (category === 'missing') continue

    // Calcular costo y nutrición
    const cost = calculateRecipeCost(recipe, ingredientMap)
    const nutrition = calculateNutrition(recipe, ingredientMap)

    // Calcular score
    const score = calculateScore(recipe, matched, missing, input.priorities, cost.costPerServingCOP)

    allMatched.push({
      recipe,
      category,
      score,
      matchedIngredients: matched,
      missingIngredients: missing,
      totalCostCOP: cost.totalCostCOP,
      costPerServingCOP: cost.costPerServingCOP,
      totalKcal: nutrition.totalKcal,
      kcalPerServing: nutrition.kcalPerServing,
      proteinPerServing: nutrition.proteinPerServing,
      carbsPerServing: nutrition.carbsPerServing,
      fatPerServing: nutrition.fatPerServing,
      satietyLabel: nutrition.satietyLabel,
    })
  }

  // Ordenar por score descendente
  allMatched.sort((a, b) => b.score - a.score)

  const familyRepresentatives = selectBestMatchedRecipeFamilyEntries(allMatched)

  // Clasificar en grupos
  const ready = familyRepresentatives
    .filter((m) => m.category === 'ready')
    .sort((a, b) => b.score - a.score)
  const almost = familyRepresentatives
    .filter((m) => m.category === 'almost')
    .sort((a, b) => b.score - a.score)

  // Top 5 más baratas y más rápidas (de todas las que puede hacer o casi)
  const cheapest = [...familyRepresentatives]
    .sort((a, b) => a.costPerServingCOP - b.costPerServingCOP)
    .slice(0, 5)
  const fastest = [...familyRepresentatives]
    .sort((a, b) => a.recipe.prepTimeMinutes - b.recipe.prepTimeMinutes)
    .slice(0, 5)

  return { ready, almost, cheapest, fastest }
}

/**
 * Clasifica una receta según los ingredientes seleccionados.
 * Ignora ingredientes base (pantry) y opcionales.
 */
function classifyRecipe(
  recipe: Recipe,
  selectedIds: Set<string>,
  ingredientMap: Map<string, Ingredient>
): { matched: string[]; missing: string[]; category: MatchCategory } {
  const matched: string[] = []
  const missing: string[] = []

  for (const ri of recipe.ingredients) {
    const ingredient = ingredientMap.get(ri.ingredientId)
    if (!ingredient) continue

    // Ingredientes base (pantry) no cuentan
    if (ingredient.isPantryBase) continue

    // Ingredientes opcionales no bloquean
    if (ri.isOptional) {
      if (selectedIds.has(ri.ingredientId)) {
        matched.push(ri.ingredientId)
      }
      continue
    }

    // Ingrediente principal
    if (selectedIds.has(ri.ingredientId)) {
      matched.push(ri.ingredientId)
    } else {
      missing.push(ri.ingredientId)
    }
  }

  let category: MatchCategory
  if (missing.length === 0) {
    category = 'ready'
  } else if (missing.length <= 2) {
    category = 'almost'
  } else {
    category = 'missing'
  }

  return { matched, missing, category }
}

/**
 * Fórmula de scoring:
 * score = ingredientMatch * 0.45 + priorityMatch * 0.20 + costScore * 0.15 + timeScore * 0.10 + nutritionScore * 0.10
 */
function calculateScore(
  recipe: Recipe,
  matched: string[],
  missing: string[],
  priorities: PriorityTag[],
  costPerServing: number
): number {
  const totalIngredients = matched.length + missing.length

  // 1. Ingredient match (0-100)
  const ingredientMatchScore = totalIngredients > 0
    ? (matched.length / totalIngredients) * 100
    : 100

  // 2. Priority match (0-100)
  const priorityMatchScore = calculatePriorityMatch(recipe, priorities)

  // 3. Cost score (0-100, cheaper = better)
  const costScore = Math.max(
    0,
    100 - (costPerServing / NORMALIZATION.maxCostPerServingCOP) * 100
  )

  // 4. Time score (0-100, faster = better)
  const timeScore = Math.max(
    0,
    100 - (recipe.prepTimeMinutes / NORMALIZATION.maxPrepTimeMinutes) * 100
  )

  // 5. Nutrition score (placeholder: basado en si cumple prioridades de salud)
  const nutritionScore = priorities.includes('healthy')
    ? recipe.priorityTags.includes('healthy') ? 100 : 30
    : 50

  const score =
    ingredientMatchScore * SCORE_WEIGHTS.ingredientMatch +
    priorityMatchScore * SCORE_WEIGHTS.priorityMatch +
    costScore * SCORE_WEIGHTS.cost +
    timeScore * SCORE_WEIGHTS.time +
    nutritionScore * SCORE_WEIGHTS.nutrition

  // Penalización por faltantes
  if (missing.length === 1) return score * 0.9
  if (missing.length === 2) return score * 0.75

  return score
}

/**
 * Calcula qué tan bien coincide una receta con las prioridades del usuario.
 */
function calculatePriorityMatch(recipe: Recipe, priorities: PriorityTag[]): number {
  if (priorities.length === 0) return 50 // neutral

  let matches = 0
  for (const p of priorities) {
    if (recipe.priorityTags.includes(p)) matches++
  }

  return (matches / priorities.length) * 100
}

/**
 * Genera la lista de compra mínima.
 * Agrupa ingredientes faltantes de varias recetas para recomendar una compra pequeña.
 */
export function generateShoppingList(
  matchResult: MatchResult,
  ingredientMap: Map<string, Ingredient>
): Array<{ ingredient: Ingredient; unlocksRecipes: number }> {
  const faltanteCount = new Map<string, number>()

  // Contar cuántas recetas desbloquea cada ingrediente faltante
  for (const matched of matchResult.almost) {
    for (const missingId of matched.missingIngredients) {
      faltanteCount.set(missingId, (faltanteCount.get(missingId) || 0) + 1)
    }
  }

  // Convertir a lista ordenada por impacto
  const list = Array.from(faltanteCount.entries())
    .map(([id, count]) => ({
      ingredient: ingredientMap.get(id)!,
      unlocksRecipes: count,
    }))
    .filter((item) => item.ingredient !== undefined)
    .sort((a, b) => b.unlocksRecipes - a.unlocksRecipes)

  return list
}
