export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export type PriorityTag = 'quick' | 'cheap' | 'healthy' | 'filling'

export type Difficulty = 'fácil' | 'medio' | 'difícil'

export interface RecipeIngredient {
  ingredientId: string
  quantity: number
  unit: string
  isOptional: boolean
}

export interface Recipe {
  id: string
  title: string
  slug: string
  mealType: MealType
  priorityTags: PriorityTag[]
  imageUrl: string
  prepTimeMinutes: number
  servings: number
  difficulty: Difficulty
  instructionsMd: string
  isPublished: boolean
  ingredients: RecipeIngredient[]
}
