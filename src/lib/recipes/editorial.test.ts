import { describe, expect, it } from 'vitest'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'
import type { MealType, Recipe } from '@/types/recipe'
import {
  dedupeRecipesByFamily,
  getRecipeEditorialWarnings,
  selectHomePreviewRecipes,
} from './editorial'

function buildRecipe(id: string, mealType: MealType, overrides: Partial<Recipe> = {}): Recipe {
  return {
    id,
    title: id,
    slug: id,
    mealType,
    priorityTags: ['quick'],
    imageUrl: 'https://example.com/recipe.jpg',
    prepTimeMinutes: 10,
    servings: 1,
    difficulty: 'fácil',
    instructionsMd: '1. Mezclar.',
    upgradeTips: [
      { kind: 'budget', tip: 'Rinde mas con algo barato.' },
      { kind: 'nutritious', tip: 'Subela con algo verde.' },
    ],
    isPublished: true,
    ingredients: [],
    ...overrides,
  }
}

describe('dedupeRecipesByFamily', () => {
  it('keeps only the first recipe of each editorial family', () => {
    const recipes = [
      buildRecipe('arepa-queso', 'breakfast', { familyId: 'fam-arepa-base', familyLabel: 'Arepa base', variationLabel: 'Queso' }),
      buildRecipe('arepa-huevo', 'dinner', { familyId: 'fam-arepa-base', familyLabel: 'Arepa base', variationLabel: 'Huevo' }),
      buildRecipe('frijoles-arroz', 'lunch'),
    ]

    expect(dedupeRecipesByFamily(recipes).map((recipe) => recipe.id)).toEqual([
      'arepa-queso',
      'frijoles-arroz',
    ])
  })
})

describe('selectHomePreviewRecipes', () => {
  it('prefers showing a broader meal mix before filling remaining slots', () => {
    const recipes = [
      buildRecipe('desayuno-1', 'breakfast'),
      buildRecipe('desayuno-2', 'breakfast'),
      buildRecipe('almuerzo-1', 'lunch'),
      buildRecipe('cena-1', 'dinner'),
      buildRecipe('snack-1', 'snack'),
    ]

    expect(selectHomePreviewRecipes(recipes, 3).map((recipe) => recipe.id)).toEqual([
      'desayuno-1',
      'almuerzo-1',
      'cena-1',
    ])
  })
})

describe('getRecipeEditorialWarnings', () => {
  it('keeps the active seed aligned with the editorial rules', () => {
    expect(getRecipeEditorialWarnings(getPublishedRecipes())).toEqual([])
  })
})
