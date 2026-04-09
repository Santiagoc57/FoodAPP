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

  it('matches newly added D1-style produce and pantry staples', () => {
    const parsed = parseIngredientFreeText('plátano, cebolla larga, aguacate, panela', ingredients)

    expect(parsed.suggestedIds).toEqual([
      'ing-platano',
      'ing-cebolla-larga',
      'ing-aguacate',
      'ing-panela',
    ])
  })
})

describe('searchIngredientCandidates', () => {
  const ingredients = getSelectableIngredients()

  it('finds manual fallback candidates by partial query', () => {
    const results = searchIngredientCandidates('ques', ingredients)

    expect(results[0]?.id).toBe('ing-queso')
  })

  it('finds expanded D1-focused candidates without accents', () => {
    const results = searchIngredientCandidates('maracu', ingredients)

    expect(results[0]?.id).toBe('ing-maracuya')
  })

  it('ranks long phrase matches for vegetables correctly', () => {
    const results = searchIngredientCandidates('cebolla lar', ingredients)

    expect(results[0]?.id).toBe('ing-cebolla-larga')
  })
})
