import type { MatchedRecipe } from '@/types/matching'
import type { MealType, Recipe, RecipeUpgradeKind } from '@/types/recipe'

type FamilySuggestion = {
  familyId: string
  familyLabel: string
}

type FamilyDedupeOptions = {
  rotationKey?: string
}

const HOME_MEAL_ORDER: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']
const UPGRADE_KINDS: RecipeUpgradeKind[] = ['budget', 'nutritious']
const MATCH_CATEGORY_ORDER = {
  ready: 0,
  almost: 1,
  missing: 2,
} satisfies Record<MatchedRecipe['category'], number>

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

function hashString(value: string): number {
  let hash = 0

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0
  }

  return hash
}

function getRotatedFamilyIndex(familyKey: string, length: number, rotationKey?: string): number {
  if (!rotationKey || length <= 1) return 0
  return hashString(`${rotationKey}:${familyKey}`) % length
}

function compareMatchedRecipeFamilyCandidate(a: MatchedRecipe, b: MatchedRecipe): number {
  return MATCH_CATEGORY_ORDER[a.category] - MATCH_CATEGORY_ORDER[b.category] ||
    b.score - a.score ||
    a.missingIngredients.length - b.missingIngredients.length ||
    a.recipe.prepTimeMinutes - b.recipe.prepTimeMinutes ||
    a.costPerServingCOP - b.costPerServingCOP ||
    a.recipe.id.localeCompare(b.recipe.id)
}

export function getDailyRecipeRotationKey(now = new Date()): string {
  return now.toISOString().slice(0, 10)
}

export function dedupeRecipeFamilyEntries<T extends { recipe: Recipe }>(
  entries: T[],
  options: FamilyDedupeOptions = {},
): T[] {
  if (options.rotationKey) {
    const familyOrder: string[] = []
    const families = new Map<string, T[]>()

    entries.forEach((entry) => {
      const familyKey = getRecipeFamilyKey(entry.recipe)

      if (!families.has(familyKey)) {
        families.set(familyKey, [])
        familyOrder.push(familyKey)
      }

      families.get(familyKey)?.push(entry)
    })

    return familyOrder.map((familyKey) => {
      const familyEntries = families.get(familyKey) ?? []
      const selectedIndex = getRotatedFamilyIndex(familyKey, familyEntries.length, options.rotationKey)
      return familyEntries[selectedIndex]
    }).filter((entry): entry is T => Boolean(entry))
  }

  const seen = new Set<string>()

  return entries.filter((entry) => {
    const familyKey = getRecipeFamilyKey(entry.recipe)

    if (seen.has(familyKey)) return false
    seen.add(familyKey)
    return true
  })
}

export function dedupeRecipesByFamily(recipes: Recipe[], options: FamilyDedupeOptions = {}): Recipe[] {
  return dedupeRecipeFamilyEntries(recipes.map((recipe) => ({ recipe })), options).map((entry) => entry.recipe)
}

export function dedupeMatchedRecipesByFamily(matches: MatchedRecipe[]): MatchedRecipe[] {
  return dedupeRecipeFamilyEntries(matches)
}

export function selectBestMatchedRecipeFamilyEntries(matches: MatchedRecipe[]): MatchedRecipe[] {
  const sortedMatches = [...matches].sort(compareMatchedRecipeFamilyCandidate)

  return dedupeMatchedRecipesByFamily(sortedMatches)
}

export function getRecipeFamilyVariants(recipe: Recipe, recipes: Recipe[]): Recipe[] {
  if (!recipe.familyId) return [recipe]

  const variants = recipes.filter((candidate) => (
    candidate.familyId === recipe.familyId &&
    candidate.mealType === recipe.mealType &&
    (candidate.isPublished || candidate.id === recipe.id)
  ))

  return variants.length > 0 ? variants : [recipe]
}

export function getRecipeVariationDisplayLabel(recipe: Recipe): string {
  const label = recipe.variationLabel ?? recipe.title

  return label
    .replace(/^Versión\s+/i, '')
    .replace(/^(?:con|de)\s+/i, '')
    .replace(/^./u, (match) => match.toLocaleUpperCase('es-CO'))
}

export function selectHomePreviewRecipes(
  recipes: Recipe[],
  limit = 3,
  options: FamilyDedupeOptions = {},
): Recipe[] {
  const dedupedRecipes = dedupeRecipesByFamily(recipes, options)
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
