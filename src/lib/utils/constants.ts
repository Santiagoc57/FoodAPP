import type { PriorityTag, MealType } from '@/types/recipe'

/** Etiquetas de tipo de comida en español */
export const MEAL_TYPE_LABELS: Record<MealType, string> = {
  breakfast: 'Desayuno',
  lunch: 'Almuerzo',
  dinner: 'Cena',
  snack: 'Snack',
}

/** Emojis por tipo de comida */
export const MEAL_TYPE_EMOJI: Record<MealType, string> = {
  breakfast: '🌅',
  lunch: '☀️',
  dinner: '🌙',
  snack: '🍿',
}

/** Etiquetas de prioridad en español */
export const PRIORITY_LABELS: Record<PriorityTag, string> = {
  quick: 'Rápido',
  cheap: 'Barato',
  healthy: 'Saludable',
  filling: 'Llenador',
}

/** Emojis de prioridad */
export const PRIORITY_EMOJI: Record<PriorityTag, string> = {
  quick: '⚡',
  cheap: '💰',
  healthy: '🥗',
  filling: '💪',
}

/** Colores de badge para prioridades (Tailwind classes) */
export const PRIORITY_COLORS: Record<PriorityTag, string> = {
  quick: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  cheap: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  healthy: 'bg-green-500/20 text-green-300 border-green-500/30',
  filling: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
}

/** Colores de badge para categorías de match */
export const MATCH_CATEGORY_COLORS = {
  ready: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  almost: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  missing: 'bg-red-500/20 text-red-300 border-red-500/30',
}

/** Score weights */
export const SCORE_WEIGHTS = {
  ingredientMatch: 0.45,
  priorityMatch: 0.20,
  cost: 0.15,
  time: 0.10,
  nutrition: 0.10,
} as const

/** Max values for normalization */
export const NORMALIZATION = {
  maxPrepTimeMinutes: 60,
  maxCostPerServingCOP: 15000,
  maxKcalPerServing: 800,
} as const
