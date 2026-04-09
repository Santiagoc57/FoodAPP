import type { MatchedRecipe } from '@/types/matching'
import type { MealType, Recipe, RecipeUpgradeKind } from '@/types/recipe'

type FamilySuggestion = {
  familyId: string
  familyLabel: string
}

const HOME_MEAL_ORDER: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']
const UPGRADE_KINDS: RecipeUpgradeKind[] = ['budget', 'nutritious']

function normalizeTitle(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function suggestFamilyFromTitle(recipe: Recipe): FamilySuggestion | null {
  const normalizedTitle = normalizeTitle(recipe.title)

  if (
    normalizedTitle.startsWith('arepa con ') &&
    !normalizedTitle.includes('pizza') &&
    !normalizedTitle.includes('migado') &&
    !normalizedTitle.includes('rellena')
  ) {
    return {
      familyId: 'fam-arepa-base',
      familyLabel: 'Arepa con queso y una proteina',
    }
  }

  if (normalizedTitle.includes('sandwich') || normalizedTitle.includes('sanduche')) {
    return {
      familyId: 'fam-sanduche-base',
      familyLabel: 'Sanduche con proteina y queso',
    }
  }

  if (normalizedTitle.startsWith('cafe con ')) {
    return {
      familyId: 'fam-cafe-acompanado',
      familyLabel: 'Cafe con acompanante sencillo',
    }
  }

  if (
    normalizedTitle.includes('yogur') ||
    normalizedTitle.includes('granola') ||
    normalizedTitle === 'frutas con yogur'
  ) {
    return {
      familyId: 'fam-fruta-lacteo-crocante',
      familyLabel: 'Fruta con lacteo y crocante',
    }
  }

  if (normalizedTitle.startsWith('wrap ') || normalizedTitle.startsWith('tortilla con relleno')) {
    return {
      familyId: 'fam-wrap-proteina',
      familyLabel: 'Wrap o tortilla con proteina',
    }
  }

  return null
}

export function getRecipeFamilyKey(recipe: Recipe): string {
  return recipe.familyId ?? recipe.id
}

export function dedupeRecipeFamilyEntries<T extends { recipe: Recipe }>(entries: T[]): T[] {
  const seen = new Set<string>()

  return entries.filter((entry) => {
    const familyKey = getRecipeFamilyKey(entry.recipe)

    if (seen.has(familyKey)) return false
    seen.add(familyKey)
    return true
  })
}

export function dedupeRecipesByFamily(recipes: Recipe[]): Recipe[] {
  return dedupeRecipeFamilyEntries(recipes.map((recipe) => ({ recipe }))).map((entry) => entry.recipe)
}

export function dedupeMatchedRecipesByFamily(matches: MatchedRecipe[]): MatchedRecipe[] {
  return dedupeRecipeFamilyEntries(matches)
}

export function selectHomePreviewRecipes(recipes: Recipe[], limit = 3): Recipe[] {
  const dedupedRecipes = dedupeRecipesByFamily(recipes)
  const buckets = new Map<MealType, Recipe[]>()

  HOME_MEAL_ORDER.forEach((mealType) => {
    buckets.set(mealType, dedupedRecipes.filter((recipe) => recipe.mealType === mealType))
  })

  const selected: Recipe[] = []
  const usedIds = new Set<string>()

  // When multiple meal types are present, surface a broader mix first.
  HOME_MEAL_ORDER.forEach((mealType) => {
    if (selected.length >= limit) return

    const candidate = buckets.get(mealType)?.[0]
    if (!candidate || usedIds.has(candidate.id)) return

    selected.push(candidate)
    usedIds.add(candidate.id)
  })

  if (selected.length >= limit) {
    return selected.slice(0, limit)
  }

  for (const recipe of dedupedRecipes) {
    if (selected.length >= limit) break
    if (usedIds.has(recipe.id)) continue

    selected.push(recipe)
    usedIds.add(recipe.id)
  }

  return selected
}

export function getRecipeEditorialWarnings(recipes: Recipe[]): string[] {
  const warnings: string[] = []

  for (const recipe of recipes) {
    if (!recipe.upgradeTips || recipe.upgradeTips.length !== UPGRADE_KINDS.length) {
      warnings.push(`${recipe.id}: debe tener 2 upgradeTips estandarizados`)
    } else {
      const kinds = new Set(recipe.upgradeTips.map((tip) => tip.kind))

      UPGRADE_KINDS.forEach((kind) => {
        if (!kinds.has(kind)) warnings.push(`${recipe.id}: falta upgradeTip de tipo ${kind}`)
      })
    }

    if (recipe.familyId && !recipe.familyLabel) {
      warnings.push(`${recipe.id}: familyId sin familyLabel`)
    }

    if (recipe.familyId && !recipe.variationLabel) {
      warnings.push(`${recipe.id}: familyId sin variationLabel`)
    }

    const suggestion = suggestFamilyFromTitle(recipe)

    if (!suggestion) continue

    if (!recipe.familyId) {
      warnings.push(`${recipe.id}: parece pertenecer a ${suggestion.familyId} pero no tiene familyId`)
      continue
    }

    if (recipe.familyId !== suggestion.familyId) {
      warnings.push(`${recipe.id}: familyId ${recipe.familyId} no coincide con ${suggestion.familyId}`)
    }
  }

  return warnings
}
