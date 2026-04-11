import { describe, expect, it } from 'vitest'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'

describe('recipe images', () => {
  it('keeps every published recipe on a distinct image URL', () => {
    const recipes = getPublishedRecipes()
    const imageUrls = recipes.map((recipe) => recipe.imageUrl)

    expect(recipes.length).toBeGreaterThanOrEqual(120)
    expect(imageUrls.every(Boolean)).toBe(true)
    expect(new Set(imageUrls).size).toBe(imageUrls.length)
    imageUrls.forEach((imageUrl) => {
      expect(imageUrl).toMatch(/^(https:\/\/|\/recipes\/)/)
    })
  })
})
