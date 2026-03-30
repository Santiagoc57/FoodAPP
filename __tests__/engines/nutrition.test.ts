import { describe, it, expect } from 'vitest'
import { calculateNutrition } from '@/lib/engines/nutrition'
import { SEED_RECIPES } from '@/lib/data/seed-recipes'
import { getIngredientMap } from '@/lib/data/seed-ingredients'

const ingredientMap = getIngredientMap()

describe('calculateNutrition', () => {
  it('calcula calorías positivas para huevos con pan', () => {
    const recipe = SEED_RECIPES.find((r) => r.slug === 'huevos-con-pan')!
    const result = calculateNutrition(recipe, ingredientMap)

    // 2 huevos (60g c/u * 155 kcal/100g) + 2 tajadas pan (28g c/u * 265 kcal/100g)
    expect(result.totalKcal).toBeGreaterThan(200)
    expect(result.totalProtein).toBeGreaterThan(10)
  })

  it('divide nutrición por porciones correctamente', () => {
    const recipe = SEED_RECIPES.find((r) => r.slug === 'arroz-con-atun')!
    const result = calculateNutrition(recipe, ingredientMap)

    // 2 porciones
    expect(result.kcalPerServing).toBe(Math.round(result.totalKcal / 2))
    expect(result.proteinPerServing).toBe(Math.round(result.totalProtein / 2))
  })

  it('asigna saciedad alta a recetas con mucha proteína', () => {
    // Pasta con pollo tiene 200g de pechuga = alta proteína
    const recipe = SEED_RECIPES.find((r) => r.slug === 'pasta-con-pollo')!
    const result = calculateNutrition(recipe, ingredientMap)

    expect(result.satietyLabel).toBe('alta')
  })

  it('asigna saciedad baja a snacks ligeros', () => {
    // Frutas con yogur debería ser saciedad baja o media
    const recipe = SEED_RECIPES.find((r) => r.slug === 'frutas-con-yogur')!
    const result = calculateNutrition(recipe, ingredientMap)

    expect(['baja', 'media']).toContain(result.satietyLabel)
  })

  it('todos los valores son no-negativos', () => {
    for (const recipe of SEED_RECIPES) {
      const result = calculateNutrition(recipe, ingredientMap)
      expect(result.totalKcal).toBeGreaterThanOrEqual(0)
      expect(result.totalProtein).toBeGreaterThanOrEqual(0)
      expect(result.totalCarbs).toBeGreaterThanOrEqual(0)
      expect(result.totalFat).toBeGreaterThanOrEqual(0)
    }
  })
})
