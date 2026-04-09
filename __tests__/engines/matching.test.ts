import { describe, it, expect } from 'vitest'
import { matchRecipes, generateShoppingList } from '@/lib/engines/matching'
import { SEED_RECIPES } from '@/lib/data/seed-recipes'
import { SEED_INGREDIENTS, getIngredientMap } from '@/lib/data/seed-ingredients'
import type { MatchInput } from '@/types/matching'

const ingredientMap = getIngredientMap()

describe('matchRecipes', () => {
  it('clasifica receta como "ready" cuando tiene todos los ingredientes principales', () => {
    // Huevos con pan necesita: huevo + pan-tajado (pantry items no cuentan)
    const input: MatchInput = {
      selectedIngredientIds: ['ing-huevo', 'ing-pan-tajado'],
      priorities: [],
    }

    const result = matchRecipes(input, SEED_RECIPES, ingredientMap)
    const readySlugs = result.ready.map((m) => m.recipe.slug)

    expect(readySlugs).toContain('huevos-con-pan')
  })

  it('clasifica receta como "almost" cuando faltan 1-2 ingredientes', () => {
    // Avena con banano necesita: avena, leche, banano
    // Solo tenemos avena y banano -> falta leche (1 faltante)
    const input: MatchInput = {
      selectedIngredientIds: ['ing-avena', 'ing-banano'],
      priorities: [],
    }

    const result = matchRecipes(input, SEED_RECIPES, ingredientMap)
    const almostSlugs = result.almost.map((m) => m.recipe.slug)

    expect(almostSlugs).toContain('avena-con-banano')
  })

  it('no incluye recetas con más de 2 faltantes principales', () => {
    // Solo tenemos sal (pantry) → no deberíamos tener nada como "ready" o "almost"
    // excepto quizás recetas con solo 1-2 ingredientes
    const input: MatchInput = {
      selectedIngredientIds: [],
      priorities: [],
    }

    const result = matchRecipes(input, SEED_RECIPES, ingredientMap)
    
    // Con 0 ingredientes, solo recetas con <= 2 ingredientes principales aparecen en almost
    for (const m of result.ready) {
      expect(m.missingIngredients.length).toBe(0)
    }
    for (const m of result.almost) {
      expect(m.missingIngredients.length).toBeLessThanOrEqual(2)
    }
  })

  it('ignora ingredientes base (pantry) al clasificar', () => {
    // Café con pan solo necesita: café + pan + (pantry items)
    const input: MatchInput = {
      selectedIngredientIds: ['ing-cafe', 'ing-pan-tajado'],
      priorities: [],
    }

    const result = matchRecipes(input, SEED_RECIPES, ingredientMap)
    const readySlugs = result.ready.map((m) => m.recipe.slug)

    expect(readySlugs.some((slug) => slug.startsWith('cafe-con-pan'))).toBe(true)
  })

  it('filtra por tipo de comida', () => {
    const input: MatchInput = {
      selectedIngredientIds: ['ing-huevo', 'ing-pan-tajado', 'ing-queso', 'ing-arepa'],
      mealType: 'breakfast',
      priorities: [],
    }

    const result = matchRecipes(input, SEED_RECIPES, ingredientMap)
    
    for (const m of [...result.ready, ...result.almost]) {
      expect(m.recipe.mealType).toBe('breakfast')
    }
  })

  it('ordena resultados por score descendente', () => {
    const input: MatchInput = {
      selectedIngredientIds: ['ing-huevo', 'ing-pan-tajado', 'ing-arepa', 'ing-queso'],
      priorities: ['quick'],
    }

    const result = matchRecipes(input, SEED_RECIPES, ingredientMap)
    
    for (let i = 1; i < result.ready.length; i++) {
      expect(result.ready[i].score).toBeLessThanOrEqual(result.ready[i - 1].score)
    }
  })

  it('genera cheapest y fastest correctamente', () => {
    const input: MatchInput = {
      selectedIngredientIds: SEED_INGREDIENTS.filter(i => !i.isPantryBase).map(i => i.id),
      priorities: [],
    }

    const result = matchRecipes(input, SEED_RECIPES, ingredientMap)
    
    // Cheapest debe estar ordenado por costo
    for (let i = 1; i < result.cheapest.length; i++) {
      expect(result.cheapest[i].costPerServingCOP).toBeGreaterThanOrEqual(
        result.cheapest[i - 1].costPerServingCOP
      )
    }

    // Fastest debe estar ordenado por tiempo
    for (let i = 1; i < result.fastest.length; i++) {
      expect(result.fastest[i].recipe.prepTimeMinutes).toBeGreaterThanOrEqual(
        result.fastest[i - 1].recipe.prepTimeMinutes
      )
    }
  })
})

describe('generateShoppingList', () => {
  it('genera lista de compra con ingredientes faltantes ordenados por impacto', () => {
    const input: MatchInput = {
      selectedIngredientIds: ['ing-huevo', 'ing-pan-tajado'],
      priorities: [],
    }

    const result = matchRecipes(input, SEED_RECIPES, ingredientMap)
    const shopping = generateShoppingList(result, ingredientMap)

    // Debe haber ingredientes en la lista
    expect(shopping.length).toBeGreaterThan(0)

    // Debe estar ordenado por impacto descendente
    for (let i = 1; i < shopping.length; i++) {
      expect(shopping[i].unlocksRecipes).toBeLessThanOrEqual(shopping[i - 1].unlocksRecipes)
    }
  })
})
