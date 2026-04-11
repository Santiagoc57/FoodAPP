import type { Ingredient } from '@/types/ingredient'

export interface ParsedIngredientText {
  suggestedIds: string[]
  unmatchedTerms: string[]
  matchedTerms: Array<{ term: string; ingredientId: string }>
}

const STOP_WORDS = new Set([
  'tengo',
  'hay',
  'con',
  'y',
  'e',
  'de',
  'del',
  'la',
  'las',
  'el',
  'los',
  'un',
  'una',
  'unos',
  'unas',
  'mi',
  'mis',
  'en',
  'casa',
  'nevera',
  'despensa',
  'para',
  'por',
  'que',
  'tambien',
  'también',
])

const UNIT_WORDS = new Set([
  'g',
  'gr',
  'gramo',
  'gramos',
  'kg',
  'kilo',
  'kilos',
  'ml',
  'l',
  'lt',
  'litro',
  'litros',
  'und',
  'unidad',
  'unidades',
  'tajada',
  'tajadas',
  'taza',
  'tazas',
  'cucharada',
  'cucharadas',
  'paquete',
  'paquetes',
  'lata',
  'latas',
  'botella',
  'botellas',
])

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function normalizeIngredientText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-_/]/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function normalizeAlias(value: string): string {
  return normalizeIngredientText(value)
}

function normalizeForTermSplit(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-_]/g, ' ')
    .replace(/[\/|]+/g, ',')
    .replace(/[;]+/g, ',')
    .replace(/\n+/g, ',')
}

function splitTerms(input: string): string[] {
  const normalized = normalizeForTermSplit(input)
  if (!normalized) return []

  return normalized
    .split(/,|\b(?:y|e|con)\b/gi)
    .map((part) => normalizeIngredientText(part))
    .map((part) => {
      const tokens = part
        .split(/\s+/)
        .filter(Boolean)
        .filter((token) => !STOP_WORDS.has(token))
        .filter((token) => !UNIT_WORDS.has(token))
        .filter((token) => !/^\d+(?:[.,]\d+)?$/.test(token))

      return tokens.join(' ').trim()
    })
    .filter(Boolean)
}

function singularizeTerm(term: string): string[] {
  const variants = new Set<string>([term])
  const words = term.split(' ')
  const last = words.at(-1)

  if (!last) return Array.from(variants)

  if (last.endsWith('es') && last.length > 4) {
    variants.add([...words.slice(0, -1), last.slice(0, -2)].join(' ').trim())
  }

  if (last.endsWith('s') && last.length > 3) {
    variants.add([...words.slice(0, -1), last.slice(0, -1)].join(' ').trim())
  }

  return Array.from(variants).filter(Boolean)
}

function buildIngredientPhrases(ingredient: Ingredient): string[] {
  return Array.from(
    new Set([
      normalizeAlias(ingredient.name),
      normalizeAlias(ingredient.slug),
      normalizeAlias(ingredient.slug.replace(/-/g, ' ')),
      ...ingredient.aliases.map(normalizeAlias),
    ].filter(Boolean))
  ).sort((a, b) => b.length - a.length)
}

function containsWholePhrase(haystack: string, needle: string): boolean {
  const pattern = new RegExp(`(^|\\s)${escapeRegExp(needle)}(?=\\s|$)`, 'u')
  return pattern.test(haystack)
}

function scoreIngredientMatch(term: string, ingredient: Ingredient): number {
  const variants = singularizeTerm(term)
  const phrases = buildIngredientPhrases(ingredient)
  let bestScore = 0

  for (const phrase of phrases) {
    for (const variant of variants) {
      if (variant === phrase) {
        bestScore = Math.max(bestScore, 400 + phrase.length)
        continue
      }

      if (containsWholePhrase(variant, phrase)) {
        bestScore = Math.max(bestScore, 280 + phrase.length)
        continue
      }

      if (containsWholePhrase(phrase, variant)) {
        bestScore = Math.max(bestScore, 220 + variant.length)
      }
    }
  }

  return bestScore
}

function matchIngredient(term: string, ingredients: Ingredient[]): Ingredient | null {
  let bestIngredient: Ingredient | null = null
  let bestScore = 0

  for (const ingredient of ingredients) {
    const score = scoreIngredientMatch(term, ingredient)
    if (score > bestScore) {
      bestScore = score
      bestIngredient = ingredient
    }
  }

  return bestScore > 0 ? bestIngredient : null
}

export function parseIngredientFreeText(
  input: string,
  ingredients: Ingredient[],
): ParsedIngredientText {
  const terms = splitTerms(input)
  if (terms.length === 0) {
    return {
      suggestedIds: [],
      unmatchedTerms: [],
      matchedTerms: [],
    }
  }

  const suggestedIds: string[] = []
  const unmatchedTerms: string[] = []
  const matchedTerms: Array<{ term: string; ingredientId: string }> = []
  const seen = new Set<string>()

  for (const term of terms) {
    const ingredient = matchIngredient(term, ingredients)

    if (!ingredient) {
      unmatchedTerms.push(term)
      continue
    }

    matchedTerms.push({ term, ingredientId: ingredient.id })

    if (!seen.has(ingredient.id)) {
      seen.add(ingredient.id)
      suggestedIds.push(ingredient.id)
    }
  }

  return {
    suggestedIds,
    unmatchedTerms,
    matchedTerms,
  }
}

export function searchIngredientCandidates(
  query: string,
  ingredients: Ingredient[],
  excludedIds: string[] = [],
): Ingredient[] {
  const normalizedQuery = normalizeIngredientText(query)
  if (!normalizedQuery) return []

  const excluded = new Set(excludedIds)

  return ingredients
    .filter((ingredient) => !excluded.has(ingredient.id))
    .map((ingredient) => {
      const phrases = buildIngredientPhrases(ingredient)
      const bestScore = phrases.reduce((max, phrase) => {
        if (phrase === normalizedQuery) return Math.max(max, 300 + phrase.length)
        if (phrase.startsWith(normalizedQuery)) return Math.max(max, 220 + phrase.length)
        if (phrase.includes(normalizedQuery)) return Math.max(max, 160 + phrase.length)
        return max
      }, 0)

      return { ingredient, bestScore }
    })
    .filter((item) => item.bestScore > 0)
    .sort((a, b) => b.bestScore - a.bestScore || a.ingredient.name.localeCompare(b.ingredient.name, 'es'))
    .map((item) => item.ingredient)
}
