import { describe, expect, it } from 'vitest'
import { getSelectableIngredients } from '@/lib/data/seed-ingredients'
import { parseIngredientFreeText, searchIngredientCandidates } from './free-text'

describe('parseIngredientFreeText', () => {
  const ingredients = getSelectableIngredients()

  it('detects obvious pantry input without forcing the user through the grid', () => {
    const parsed = parseIngredientFreeText('jamon, panes, huevo', ingredients)

    expect(parsed.suggestedIds).toEqual(['ing-jamon', 'ing-pan-tajado', 'ing-huevo'])
    expect(parsed.unmatchedTerms).toEqual([])
  })

  it('ignores accents and casing', () => {
    const parsed = parseIngredientFreeText('JAMÓN, CAFÉ, Atún', ingredients)

    expect(parsed.suggestedIds).toEqual(['ing-jamon', 'ing-cafe', 'ing-atun'])
  })

  it('supports short phrases and conjunctions', () => {
    const parsed = parseIngredientFreeText('Tengo jamon y pan con queso', ingredients)

    expect(parsed.suggestedIds).toEqual(['ing-jamon', 'ing-pan-tajado', 'ing-queso'])
  })

  it('returns unmatched terms without breaking recognized matches', () => {
    const parsed = parseIngredientFreeText('huevo, nutella, arepas', ingredients)

    expect(parsed.suggestedIds).toEqual(['ing-huevo', 'ing-arepa'])
    expect(parsed.unmatchedTerms).toEqual(['nutella'])
  })
})

describe('searchIngredientCandidates', () => {
  const ingredients = getSelectableIngredients()

  it('finds manual fallback candidates by partial query', () => {
    const results = searchIngredientCandidates('ques', ingredients)

    expect(results[0]?.id).toBe('ing-queso')
  })
})
