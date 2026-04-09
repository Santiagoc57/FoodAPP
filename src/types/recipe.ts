export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export type PriorityTag = 'quick' | 'cheap' | 'healthy' | 'filling'

export type Difficulty = 'fácil' | 'medio' | 'difícil'

export type RecipeUpgradeKind = 'budget' | 'nutritious'

export interface RecipeIngredient {
  ingredientId: string
  quantity: number
  unit: string
  isOptional: boolean
}

export interface RecipeUpgradeTip {
  kind: RecipeUpgradeKind
  tip: string
}

export interface Recipe {
  id: string
  title: string
  slug: string
  familyId?: string
  familyLabel?: string
  variationLabel?: string
  mealType: MealType
  priorityTags: PriorityTag[]
  imageUrl: string
  prepTimeMinutes: number
  servings: number
  difficulty: Difficulty
  instructionsMd: string
  upgradeTips?: RecipeUpgradeTip[]
  isPublished: boolean
  ingredients: RecipeIngredient[]
}
