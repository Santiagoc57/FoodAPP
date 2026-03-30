import type { Ingredient } from '@/types/ingredient'

/**
 * Convierte una cantidad a gramos según la unidad y el ingrediente.
 * Esto es necesario para calcular nutrición y costos de forma uniforme.
 */
export function convertToGrams(
  quantity: number,
  unit: string,
  ingredient: Ingredient
): number {
  switch (unit) {
    case 'g':
      return quantity
    case 'ml':
      // Asumimos densidad ~1 para líquidos simples
      return quantity
    case 'unidad':
      return quantity * ingredient.avgUnitWeightG
    case 'tajada':
      return quantity * ingredient.avgUnitWeightG
    case 'cucharada':
      return quantity * ingredient.avgUnitWeightG
    case 'taza':
      return quantity * ingredient.avgUnitWeightG
    default:
      return quantity * ingredient.avgUnitWeightG
  }
}

/**
 * Convierte una cantidad a la unidad base del ingrediente para calcular costo.
 * Retorna cuántas "unidades base" se están usando.
 */
export function convertToBaseUnits(
  quantity: number,
  unit: string,
  ingredient: Ingredient
): number {
  // Si la unidad coincide con la unidad base del ingrediente, es directo
  if (unit === ingredient.defaultUnit) {
    return quantity
  }

  // Convertir todo a gramos y luego a unidades base
  const grams = convertToGrams(quantity, unit, ingredient)
  if (ingredient.avgUnitWeightG > 0) {
    return grams / ingredient.avgUnitWeightG
  }
  return quantity
}
