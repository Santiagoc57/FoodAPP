export type IngredientCategory =
  | 'proteína'
  | 'grano'
  | 'fruta'
  | 'lácteo'
  | 'vegetal'
  | 'condimento'
  | 'bebida'
  | 'otro'

export type IngredientUnit = 'unidad' | 'g' | 'ml' | 'tajada' | 'cucharada' | 'taza'

export interface Ingredient {
  id: string
  name: string
  slug: string
  aliases: string[]
  category: IngredientCategory
  isPantryBase: boolean
  defaultUnit: IngredientUnit
  kcalPer100g: number
  proteinPer100g: number
  carbsPer100g: number
  fatPer100g: number
  avgUnitWeightG: number
  pricePerUnit: number // COP por unidad base
}
