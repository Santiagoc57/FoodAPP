import type { Recipe, PriorityTag } from './recipe'

export type MatchCategory = 'ready' | 'almost' | 'missing'

export interface MatchedRecipe {
  recipe: Recipe
  category: MatchCategory
  score: number
  matchedIngredients: string[]
  missingIngredients: string[]
  totalCostCOP: number
  costPerServingCOP: number
  totalKcal: number
  kcalPerServing: number
  proteinPerServing: number
  carbsPerServing: number
  fatPerServing: number
  satietyLabel: 'baja' | 'media' | 'alta'
}

export interface MatchInput {
  selectedIngredientIds: string[]
  mealType?: string
  priorities: PriorityTag[]
}

export interface MatchResult {
  ready: MatchedRecipe[]
  almost: MatchedRecipe[]
  cheapest: MatchedRecipe[]
  fastest: MatchedRecipe[]
}
