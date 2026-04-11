import { describe, expect, it } from 'vitest'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'
import type { MealType, Recipe } from '@/types/recipe'
import type { MatchedRecipe } from '@/types/matching'
import {
  dedupeRecipesByFamily,
  getRecipeFamilyVariants,
  getRecipeVariationDisplayLabel,
  getRecipeEditorialWarnings,
  selectHomePreviewRecipes,
  selectBestMatchedRecipeFamilyEntries,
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

function buildMatch(recipe: Recipe, overrides: Partial<MatchedRecipe> = {}): MatchedRecipe {
  return {
    recipe,
    category: 'ready',
    score: 100,
    matchedIngredients: [],
    missingIngredients: [],
    totalCostCOP: 1000,
    costPerServingCOP: 1000,
    totalKcal: 400,
    kcalPerServing: 400,
    proteinPerServing: 12,
    carbsPerServing: 40,
    fatPerServing: 12,
    satietyLabel: 'media',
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

describe('selectBestMatchedRecipeFamilyEntries', () => {
  it('keeps a ready family variant over an almost-ready variant', () => {
    const readyRecipe = buildRecipe('arroz-huevo', 'lunch', {
      familyId: 'fam-arroz-proteina',
      familyLabel: 'Arroz con proteína',
      variationLabel: 'Huevo',
    })
    const almostRecipe = buildRecipe('arroz-atun', 'lunch', {
      familyId: 'fam-arroz-proteina',
      familyLabel: 'Arroz con proteína',
      variationLabel: 'Atún',
    })

    const matches = [
      buildMatch(almostRecipe, { category: 'almost', score: 99, missingIngredients: ['ing-atun'] }),
      buildMatch(readyRecipe, { category: 'ready', score: 80 }),
    ]

    expect(selectBestMatchedRecipeFamilyEntries(matches).map((match) => match.recipe.id)).toEqual([
      'arroz-huevo',
    ])
  })
})

describe('getRecipeFamilyVariants', () => {
  it('returns published variants from the same family', () => {
    const recipes = [
      buildRecipe('arroz-huevo', 'lunch', { familyId: 'fam-arroz-proteina', variationLabel: 'Versión con huevo' }),
      buildRecipe('arroz-atun', 'lunch', { familyId: 'fam-arroz-proteina', variationLabel: 'Versión con atún' }),
      buildRecipe('pasta-pollo', 'lunch', { familyId: 'fam-pasta-base', variationLabel: 'Versión con pollo' }),
      buildRecipe('arroz-oculto', 'lunch', { familyId: 'fam-arroz-proteina', isPublished: false }),
    ]

    expect(getRecipeFamilyVariants(recipes[0], recipes).map((recipe) => recipe.id)).toEqual([
      'arroz-huevo',
      'arroz-atun',
    ])
  })

  it('formats variation chips without generic prefixes', () => {
    const recipe = buildRecipe('arroz-huevo', 'lunch', { variationLabel: 'Versión con huevo' })

    expect(getRecipeVariationDisplayLabel(recipe)).toBe('Huevo')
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
