/**
 * Formatea un valor en COP para mostrar al usuario.
 * Siempre se muestra como "estimado".
 */
export function formatCOP(value: number): string {
  const rounded = Math.round(value / 100) * 100 // Redondear a centenas
  return `$${rounded.toLocaleString('es-CO')}`
}

/**
 * Formatea calorías para mostrar
 */
export function formatKcal(value: number): string {
  return `${Math.round(value)} kcal`
}

/**
 * Formatea gramos de macronutriente
 */
export function formatGrams(value: number): string {
  return `${Math.round(value)}g`
}

/**
 * Formatea minutos de preparación
 */
export function formatTime(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`
}
