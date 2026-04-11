'use client'

import Image from 'next/image'
import { Suspense, useDeferredValue, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AppBadge } from '@/components/layout/AppBadge'
import { matchRecipes, generateShoppingList } from '@/lib/engines/matching'
import { getPublishedRecipes } from '@/lib/data/seed-recipes'
import { getIngredientMap } from '@/lib/data/seed-ingredients'
import { normalizeIngredientText } from '@/lib/ingredients/free-text'
import {
  getD1StoreCatalog,
  getIngredientShoppingPrice,
} from '@/lib/pricing'
import { formatCOP } from '@/lib/utils/format'
import type { PriorityTag } from '@/types/recipe'
import type { MatchInput } from '@/types/matching'
import type { Ingredient, IngredientCategory } from '@/types/ingredient'
import type { D1StoreCatalogItem } from '@/lib/pricing'

type ShoppingVisualTone = 'gold' | 'cream' | 'mint' | 'orange'
type ShoppingMarketLayout = 'grid' | 'list'
type ShoppingStoreFilterId =
  | 'for-you'
  | 'produce'
  | 'proteins'
  | 'dairy'
  | 'drinks'
  | 'pantry'
  | 'bakery'

type ShoppingStoreCategory = Exclude<ShoppingStoreFilterId, 'for-you'>

type ShoppingMarketItem = {
  id: string
  ingredient: Ingredient | null
  ingredientIds: string[]
  storeCategory: ShoppingStoreCategory
  storeCategoryLabel: string
  productTitle: string
  displayPriceCOP: number
  displayPackLabel: string
  sourceUrl?: string
  sourceImageUrl?: string
  sourceDetail?: string
  searchText: string
  visual: { emoji: string; tone: ShoppingVisualTone }
  unlocksRecipes: number
  isPriorityItem: boolean
}

type PriorityShoppingItem = {
  ingredient: Ingredient
  pricing: ReturnType<typeof getIngredientShoppingPrice>
  displayPriceCOP: number
  displayPackLabel: string
  unlocksRecipes: number
}

const CATEGORY_VISUALS: Record<IngredientCategory, { emoji: string; tone: ShoppingVisualTone }> = {
  'proteína': { emoji: '🥚', tone: 'gold' },
  'grano': { emoji: '🍞', tone: 'cream' },
  'fruta': { emoji: '🍌', tone: 'gold' },
  'lácteo': { emoji: '🥛', tone: 'mint' },
  'vegetal': { emoji: '🥬', tone: 'mint' },
  'condimento': { emoji: '🧂', tone: 'orange' },
  'bebida': { emoji: '🥤', tone: 'gold' },
  'otro': { emoji: '🛒', tone: 'cream' },
}

const INGREDIENT_VISUALS: Record<string, { emoji: string; tone: ShoppingVisualTone }> = {
  'ing-huevo': { emoji: '🥚', tone: 'gold' },
  'ing-pan-tajado': { emoji: '🍞', tone: 'cream' },
  'ing-arepa': { emoji: '🫓', tone: 'gold' },
  'ing-arroz': { emoji: '🍚', tone: 'cream' },
  'ing-avena': { emoji: '🥣', tone: 'cream' },
  'ing-pasta': { emoji: '🍝', tone: 'orange' },
  'ing-queso': { emoji: '🧀', tone: 'mint' },
  'ing-yogur': { emoji: '🥛', tone: 'mint' },
  'ing-granola': { emoji: '🥣', tone: 'orange' },
  'ing-pollo': { emoji: '🍗', tone: 'gold' },
  'ing-atun': { emoji: '🐟', tone: 'mint' },
  'ing-salchicha': { emoji: '🌭', tone: 'orange' },
  'ing-jamon': { emoji: '🥓', tone: 'orange' },
  'ing-papa': { emoji: '🥔', tone: 'gold' },
  'ing-frijoles': { emoji: '🫘', tone: 'cream' },
  'ing-yuca': { emoji: '🥔', tone: 'cream' },
  'ing-platano': { emoji: '🍌', tone: 'gold' },
  'ing-carne-res': { emoji: '🥩', tone: 'gold' },
  'ing-aguacate': { emoji: '🥑', tone: 'mint' },
  'ing-tortilla': { emoji: '🌯', tone: 'cream' },
  'ing-banano': { emoji: '🍌', tone: 'gold' },
  'ing-cebolla': { emoji: '🧅', tone: 'mint' },
  'ing-cebolla-larga': { emoji: '🥬', tone: 'mint' },
  'ing-tomate': { emoji: '🍅', tone: 'orange' },
  'ing-leche': { emoji: '🥛', tone: 'mint' },
  'ing-galletas': { emoji: '🍪', tone: 'cream' },
}

const STORE_CATEGORY_LABELS: Record<ShoppingStoreCategory, string> = {
  produce: 'Frutas y vegetales',
  proteins: 'Proteinas',
  dairy: 'Lacteos',
  drinks: 'Bebidas',
  pantry: 'Despensa',
  bakery: 'Panaderia',
}

const STORE_CATEGORY_ORDER: ShoppingStoreCategory[] = ['proteins', 'produce', 'dairy', 'drinks', 'pantry', 'bakery']

const STORE_CATEGORY_VISUALS: Record<ShoppingStoreCategory, { emoji: string; tone: ShoppingVisualTone }> = {
  produce: { emoji: '🥬', tone: 'mint' },
  proteins: { emoji: '🥩', tone: 'gold' },
  dairy: { emoji: '🥛', tone: 'mint' },
  drinks: { emoji: '🥤', tone: 'orange' },
  pantry: { emoji: '🧂', tone: 'cream' },
  bakery: { emoji: '🥖', tone: 'gold' },
}

const STORE_FILTERS: Array<{
  id: ShoppingStoreFilterId
  label: string
  icon: string
}> = [
  { id: 'for-you', label: 'Para ti', icon: '✨' },
  { id: 'produce', label: 'Frutas y vegetales', icon: '🥬' },
  { id: 'proteins', label: 'Proteínas', icon: '🥩' },
  { id: 'dairy', label: 'Lácteos', icon: '🥛' },
  { id: 'drinks', label: 'Bebidas', icon: '🥤' },
  { id: 'pantry', label: 'Despensa', icon: '🧂' },
  { id: 'bakery', label: 'Panadería', icon: '🥖' },
]

const BAKERY_IDS = new Set(['ing-pan-tajado', 'ing-arepa'])
const PANTRY_IDS = new Set(['ing-arroz', 'ing-avena', 'ing-pasta', 'ing-granola'])

function matchesStoreFilter(filterId: ShoppingStoreFilterId, category: ShoppingStoreCategory): boolean {
  if (filterId === 'for-you') return true
  return filterId === category
}

function getShoppingVisual(ingredient: Ingredient) {
  return INGREDIENT_VISUALS[ingredient.id] ?? CATEGORY_VISUALS[ingredient.category]
}

function inferStoreCategoryFromIngredient(ingredient: Ingredient): ShoppingStoreCategory {
  if (ingredient.category === 'fruta' || ingredient.category === 'vegetal') return 'produce'
  if (ingredient.category === 'proteína') return 'proteins'
  if (ingredient.category === 'lácteo') return 'dairy'
  if (ingredient.category === 'bebida') return 'drinks'
  if (BAKERY_IDS.has(ingredient.id)) return 'bakery'
  if (ingredient.category === 'condimento' || PANTRY_IDS.has(ingredient.id)) return 'pantry'
  return 'pantry'
}

function getCatalogVisual(
  category: ShoppingStoreCategory,
  ingredient: Ingredient | null,
) {
  if (ingredient) return getShoppingVisual(ingredient)
  return STORE_CATEGORY_VISUALS[category]
}

function buildCatalogSearchText(
  product: D1StoreCatalogItem,
  linkedIngredients: Ingredient[],
) {
  return normalizeIngredientText([
    product.name,
    product.packageLabel,
    product.sourceUrl,
    ...linkedIngredients.flatMap((ingredient) => [ingredient.name, ...ingredient.aliases]),
  ].join(' '))
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const PACK_UNIT_PATTERN = '(?:kg|g|gr|grs|ml|l|lt|lts|un|und|unds|unidad|unidades)'

function getPackTokenRegex(): RegExp {
  return new RegExp(`\\b(\\d+(?:[.,]\\d+)?)\\s*(${PACK_UNIT_PATTERN})\\b`, 'gi')
}

function normalizePackUnit(unit: string): string {
  const normalizedUnit = unit.toLocaleLowerCase('es-CO')

  if (['gr', 'grs'].includes(normalizedUnit)) return 'g'
  if (['lt', 'lts'].includes(normalizedUnit)) return 'l'
  if (['un', 'und', 'unds', 'unidad', 'unidades'].includes(normalizedUnit)) return 'un'

  return normalizedUnit
}

function normalizePackLabel(label: string): string {
  return label
    .replace(getPackTokenRegex(), (_, amount: string, unit: string) => (
      `${amount} ${normalizePackUnit(unit)}`
    ))
    .replace(/\s+/g, ' ')
    .trim()
}

function getPackLabelsFromTitle(title: string): string[] {
  const labels = new Set<string>()

  for (const match of title.matchAll(getPackTokenRegex())) {
    labels.add(`${match[1]} ${normalizePackUnit(match[2])}`)
  }

  return Array.from(labels)
}

function toProductTitleCase(value: string): string {
  return value
    .toLocaleLowerCase('es-CO')
    .replace(/(^|[\s/-])(\p{L})/gu, (_, separator: string, letter: string) => (
      `${separator}${letter.toLocaleUpperCase('es-CO')}`
    ))
    .replace(/\b(Bbq|D1)\b/g, (word) => word.toLocaleUpperCase('es-CO'))
    .replace(/\b(De|Del|La|Las|El|Los|Y|A|Con)\b/g, (word, offset) => (
      offset === 0 ? word : word.toLocaleLowerCase('es-CO')
    ))
}

function getMarketProductName(item: ShoppingMarketItem): string {
  const packLabel = normalizePackLabel(item.displayPackLabel)
  const flexiblePackLabel = packLabel.split(/\s+/).map(escapeRegExp).join('\\s*')
  const cleanedTitle = item.productTitle
    .replace(/\b\d+\s*x\b/gi, ' ')
    .replace(getPackTokenRegex(), ' ')
    .replace(new RegExp(`\\s*(?:1\\s*x\\s*)?${flexiblePackLabel}\\s*$`, 'i'), '')
    .replace(/^\s*arepa\b([\s\S]*)$/i, (match) => (
      match.replace(/\bblanca\b/gi, ' ')
    ))
    .replace(/\s+/g, ' ')
    .trim()

  return toProductTitleCase(cleanedTitle || item.productTitle)
}

function getMarketProductMeta(item: ShoppingMarketItem): string {
  const packLabels = getPackLabelsFromTitle(item.productTitle)
  const displayPackLabel = normalizePackLabel(item.displayPackLabel)
  if (displayPackLabel && packLabels.length === 0) {
    packLabels.push(displayPackLabel)
  } else if (displayPackLabel && !packLabels.includes(displayPackLabel)) {
    packLabels.push(displayPackLabel)
  }

  const sourceDetail = item.sourceDetail
    ?.replace(/^Rinde\s*~\s*/i, 'aprox. ')
    .replace(/^Aprox\./, 'aprox.')

  return [...packLabels, sourceDetail].filter(Boolean).join(' · ')
}

function CompraContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [productSearch, setProductSearch] = useState('')
  const [storeFilter, setStoreFilter] = useState<ShoppingStoreFilterId>('for-you')
  const [marketLayout, setMarketLayout] = useState<ShoppingMarketLayout>('grid')
  const [selectedProductIdsOverride, setSelectedProductIdsOverride] = useState<string[] | null>(null)
  const [isCartMenuOpen, setIsCartMenuOpen] = useState(false)

  const meal = searchParams.get('meal') || undefined
  const priorities = (searchParams.get('priorities') || '').split(',').filter(Boolean) as PriorityTag[]
  const ingredientIds = (searchParams.get('ingredients') || '').split(',').filter(Boolean)
  const explicitShoppingIngredientIds = useMemo(() => (
    Array.from(new Set((searchParams.get('shopping') || '').split(',').filter(Boolean)))
  ), [searchParams])
  const deferredProductSearch = useDeferredValue(productSearch)

  const ingredientMap = useMemo(() => getIngredientMap(), [])
  const d1StoreCatalog = useMemo(() => getD1StoreCatalog(), [])

  const shoppingList = useMemo(() => {
    const explicitList = explicitShoppingIngredientIds
      .map((ingredientId) => ingredientMap.get(ingredientId))
      .filter((ingredient): ingredient is Ingredient => (
        ingredient !== undefined && !ingredient.isPantryBase
      ))
      .map((ingredient) => ({
        ingredient,
        unlocksRecipes: 1,
      }))
    const list = explicitList.length > 0
      ? explicitList
      : (() => {
          const input: MatchInput = {
            selectedIngredientIds: ingredientIds,
            mealType: meal,
            priorities,
          }

          const results = matchRecipes(input, getPublishedRecipes(), ingredientMap)
          return generateShoppingList(results, ingredientMap)
        })()
    const pricedList: PriorityShoppingItem[] = list
      .map((item) => ({
        ingredient: item.ingredient,
        unlocksRecipes: item.unlocksRecipes,
        pricing: getIngredientShoppingPrice(item.ingredient),
      }))
      .map((item) => ({
        ...item,
        displayPriceCOP: item.pricing.sourcePackagePriceCOP ?? item.pricing.amountCOP,
        displayPackLabel: item.pricing.sourcePackageLabel ?? item.pricing.displayUnitLabel,
        isPriorityItem: true,
      }))

    return pricedList
  }, [explicitShoppingIngredientIds, ingredientIds, ingredientMap, meal, priorities])

  const normalizedProductSearch = normalizeIngredientText(deferredProductSearch)

  const catalogItems = useMemo(() => {
    const priorityUnlocks = new Map(shoppingList.map((item) => [item.ingredient.id, item.unlocksRecipes]))
    const catalogProductsByIngredientId = new Map<string, D1StoreCatalogItem[]>()

    d1StoreCatalog.forEach((product) => {
      product.linkedIngredientIds.forEach((ingredientId) => {
        const current = catalogProductsByIngredientId.get(ingredientId) ?? []
        current.push(product)
        catalogProductsByIngredientId.set(ingredientId, current)
      })
    })

    const priorityProductIds = new Set<string>()
    const mappedPriorityIngredientIds = new Set<string>()

    shoppingList.forEach((item) => {
      const match = catalogProductsByIngredientId.get(item.ingredient.id)?.[0]

      if (match) {
        priorityProductIds.add(match.id)
        mappedPriorityIngredientIds.add(item.ingredient.id)
      }
    })

    const catalogProducts: ShoppingMarketItem[] = d1StoreCatalog.map((product) => {
      const linkedIngredients = product.linkedIngredientIds
        .map((ingredientId) => ingredientMap.get(ingredientId))
        .filter((ingredient): ingredient is Ingredient => Boolean(ingredient))
      const primaryIngredient = linkedIngredients[0] ?? null
      const normalizedPricing = primaryIngredient ? getIngredientShoppingPrice(primaryIngredient) : null

      return {
        id: product.id,
        ingredient: primaryIngredient,
        ingredientIds: product.linkedIngredientIds,
        storeCategory: product.category,
        storeCategoryLabel: STORE_CATEGORY_LABELS[product.category],
        productTitle: product.name,
        displayPriceCOP: product.packagePriceCOP,
        displayPackLabel: product.packageLabel,
        sourceUrl: product.sourceUrl,
        sourceImageUrl: product.sourceImageUrl,
        sourceDetail: normalizedPricing
          ? `Rinde ~ ${formatCOP(normalizedPricing.amountCOP)} / ${normalizedPricing.displayUnitLabel}`
          : undefined,
        searchText: buildCatalogSearchText(product, linkedIngredients),
        visual: getCatalogVisual(product.category, primaryIngredient),
        unlocksRecipes: linkedIngredients.reduce((max, ingredient) => {
          return Math.max(max, priorityUnlocks.get(ingredient.id) ?? 0)
        }, 0),
        isPriorityItem: priorityProductIds.has(product.id),
      }
    })

    const fallbackPriorityItems: ShoppingMarketItem[] = shoppingList
      .filter((item) => !mappedPriorityIngredientIds.has(item.ingredient.id))
      .map((item) => {
        const pricing = getIngredientShoppingPrice(item.ingredient)
        const storeCategory = inferStoreCategoryFromIngredient(item.ingredient)
        const productTitle = pricing.sourceProductName ?? item.ingredient.name

        return {
          id: `fallback-${item.ingredient.id}`,
          ingredient: item.ingredient,
          ingredientIds: [item.ingredient.id],
          storeCategory,
          storeCategoryLabel: STORE_CATEGORY_LABELS[storeCategory],
          productTitle,
          displayPriceCOP: pricing.sourcePackagePriceCOP ?? pricing.amountCOP,
          displayPackLabel: pricing.sourcePackageLabel ?? pricing.displayUnitLabel,
          sourceUrl: pricing.sourceUrl,
          sourceImageUrl: pricing.sourceImageUrl,
          sourceDetail: `Rinde ~ ${formatCOP(pricing.amountCOP)} / ${pricing.displayUnitLabel}`,
          searchText: normalizeIngredientText([
            productTitle,
            item.ingredient.name,
            ...item.ingredient.aliases,
            pricing.sourcePackageLabel,
            pricing.displayUnitLabel,
          ].filter(Boolean).join(' ')),
          visual: getShoppingVisual(item.ingredient),
          unlocksRecipes: item.unlocksRecipes,
          isPriorityItem: true,
        }
      })

    return [...catalogProducts, ...fallbackPriorityItems].sort((left, right) => {
      if (left.isPriorityItem !== right.isPriorityItem) {
        return Number(right.isPriorityItem) - Number(left.isPriorityItem)
      }

      return left.productTitle.localeCompare(right.productTitle, 'es')
    })
  }, [d1StoreCatalog, ingredientMap, shoppingList])

  const explicitSelectedProductIds = useMemo(() => {
    const explicitIngredientSet = new Set(explicitShoppingIngredientIds)
    return catalogItems
      .filter((item) => (
        item.isPriorityItem
        && item.ingredientIds.some((ingredientId) => explicitIngredientSet.has(ingredientId))
      ))
      .map((item) => item.id)
  }, [catalogItems, explicitShoppingIngredientIds])

  const selectedProductIds = selectedProductIdsOverride ?? explicitSelectedProductIds

  const catalogById = useMemo(
    () => new Map(catalogItems.map((item) => [item.id, item])),
    [catalogItems],
  )

  const visibleShoppingItems = useMemo(() => {
    const baseList = storeFilter === 'for-you'
      ? catalogItems.filter((item) => item.isPriorityItem)
      : catalogItems.filter((item) => matchesStoreFilter(storeFilter, item.storeCategory))

    if (!normalizedProductSearch) return baseList

    const searchPool = storeFilter === 'for-you'
      ? catalogItems
      : catalogItems.filter((item) => matchesStoreFilter(storeFilter, item.storeCategory))

    return searchPool.filter((item) => item.searchText.includes(normalizedProductSearch))
  }, [catalogItems, normalizedProductSearch, storeFilter])

  const storeFilterCounts = useMemo(() => {
    const hasSearch = normalizedProductSearch.length > 0
    const counts: Record<ShoppingStoreFilterId, number> = {
      'for-you': 0,
      produce: 0,
      proteins: 0,
      dairy: 0,
      drinks: 0,
      pantry: 0,
      bakery: 0,
    }

    catalogItems.forEach((item) => {
      const matchesSearch = !hasSearch || item.searchText.includes(normalizedProductSearch)
      if (!matchesSearch) return

      if (hasSearch || item.isPriorityItem) {
        counts['for-you'] += 1
      }

      counts[item.storeCategory] += 1
    })

    return counts
  }, [catalogItems, normalizedProductSearch])

  const selectedProducts = useMemo(
    () => selectedProductIds.map((id) => catalogById.get(id)).filter((item): item is ShoppingMarketItem => Boolean(item)),
    [catalogById, selectedProductIds],
  )

  const selectedProductsTotal = useMemo(
    () => selectedProducts.reduce((sum, item) => sum + item.displayPriceCOP, 0),
    [selectedProducts],
  )

  const recipesWithCart = useMemo(() => {
    if (selectedProducts.length === 0) {
      return { readyCount: 0, almostCount: 0 }
    }

    const combinedSelectedIngredientIds = Array.from(new Set([
      ...ingredientIds,
      ...selectedProducts.flatMap((item) => item.ingredientIds),
    ]))
    const result = matchRecipes(
      {
        selectedIngredientIds: combinedSelectedIngredientIds,
        mealType: meal,
        priorities,
      },
      getPublishedRecipes(),
      ingredientMap,
    )

    return {
      readyCount: result.ready.length,
      almostCount: result.almost.length,
    }
  }, [ingredientIds, ingredientMap, meal, priorities, selectedProducts])

  const groupedSelectedProducts = useMemo(() => {
    return STORE_CATEGORY_ORDER
      .map((category) => {
        const items = selectedProducts.filter((item) => item.storeCategory === category)

        return {
          category,
          label: STORE_CATEGORY_LABELS[category],
          items,
          total: items.reduce((sum, item) => sum + item.displayPriceCOP, 0),
        }
      })
      .filter((group) => group.items.length > 0)
  }, [selectedProducts])

  const handleToggleProduct = (ingredientId: string) => {
    setSelectedProductIdsOverride((current) => {
      const selectedIds = current ?? selectedProductIds
      return selectedIds.includes(ingredientId)
        ? selectedIds.filter((id) => id !== ingredientId)
        : [...selectedIds, ingredientId]
    })
  }

  return (
    <main className="app-page pb-nav">
      <div className="app-stack">
        <header className="app-gutter topbar animate-fade-in">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="icon-button icon-button--back"
              id="btn-back"
              aria-label="Volver"
            >
              ←
            </button>
            <div className="topbar-meta">
              <h1 className="screen-title">
                Carrito <span className="headline-highlight">inteligente</span>
              </h1>
            </div>
          </div>

          <AppBadge compact />
        </header>

        {shoppingList.length === 0 ? (
          <section className="app-gutter surface-card purchase-empty animate-fade-in animate-fade-in-delay-2">
            <div className="purchase-empty__emoji" aria-hidden="true">✅</div>
            <h2 className="mt-4 text-[1.35rem] font-black">Ya tienes lo importante</h2>
            <p className="mt-3 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
              No hace falta compra mínima para las recetas que te quedaron. Puedes volver y explorar otra combinación.
            </p>
            <button type="button" onClick={() => router.back()} className="btn-primary mt-6 px-6 py-4">
              Volver a ingredientes
            </button>
          </section>
        ) : (
          <>
            <section className="app-gutter animate-fade-in animate-fade-in-delay-3">
              <div className="shopping-market-toolbar">
                <div className="shopping-market-search-row">
                  <label className="search-box shopping-market-search" htmlFor="shopping-market-search">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="search-box__icon"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>
                    <input
                      id="shopping-market-search"
                      type="search"
                      value={productSearch}
                      onChange={(event) => setProductSearch(event.target.value)}
                      placeholder="Buscar alimentos o productos"
                      className="search-input"
                    />
                  </label>

                  <button
                    type="button"
                    className="shopping-layout-toggle"
                    onClick={() => setMarketLayout((current) => current === 'grid' ? 'list' : 'grid')}
                    aria-label={marketLayout === 'grid' ? 'Ver productos en modo horizontal' : 'Ver productos en grilla'}
                    title={marketLayout === 'grid' ? 'Modo horizontal' : 'Modo grilla'}
                  >
                    {marketLayout === 'grid' ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 7h14" />
                        <path d="M5 12h14" />
                        <path d="M5 17h14" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 5h5v5H5z" />
                        <path d="M14 5h5v5h-5z" />
                        <path d="M5 14h5v5H5z" />
                        <path d="M14 14h5v5h-5z" />
                      </svg>
                    )}
                  </button>
                </div>

                <div className="shopping-store-filter-strip" aria-label="Pasillos del catalogo">
                  {STORE_FILTERS.map((filter) => {
                    const isActive = storeFilter === filter.id

                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setStoreFilter(filter.id)}
                        className={`shopping-store-filter${isActive ? ' active' : ''}`}
                        aria-pressed={isActive}
                      >
                        <span className="shopping-store-filter__icon-shell">
                          <span className="shopping-store-filter__icon" aria-hidden="true">
                            {filter.icon}
                          </span>
                          <span className="count-badge count-badge--store" aria-hidden="true">
                            {storeFilterCounts[filter.id] > 99 ? '99+' : storeFilterCounts[filter.id]}
                          </span>
                        </span>
                        <span className="shopping-store-filter__label">{filter.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {visibleShoppingItems.length === 0 ? (
                <div className="shopping-market-empty">
                  No encontramos productos con ese nombre en el catalogo disponible.
                </div>
              ) : (
                <div className={`shopping-market-grid shopping-market-grid--${marketLayout}`}>
                  {visibleShoppingItems.map((item, index) => {
                    const isSelected = selectedProductIds.includes(item.id)
                    const productName = getMarketProductName(item)
                    const productMeta = getMarketProductMeta(item)

                    return (
                      <article
                        key={item.id}
                        className={`shopping-market-card shopping-market-card--${marketLayout} animate-fade-in${isSelected ? ' shopping-market-card--selected' : ''}`}
                        style={{ animationDelay: `${index * 0.05}s`, opacity: 0 }}
                      >
                        <div className={`shopping-market-card__visual shopping-market-card__visual--${item.visual.tone}`}>
                          <div className="shopping-market-card__product">
                            <div className="shopping-market-card__product-shadow" />
                            {item.sourceImageUrl ? (
                              <Image
                                src={item.sourceImageUrl}
                                alt={item.productTitle}
                                width={280}
                                height={280}
                                loading="lazy"
                                className="shopping-market-card__image"
                              />
                            ) : (
                              <span className="shopping-market-card__emoji" aria-hidden="true">
                                {item.visual.emoji}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="shopping-market-card__content">
                          <div className="shopping-market-card__head">
                            <h3 className="shopping-market-card__title" title={item.productTitle}>{productName}</h3>
                            <p className="shopping-market-card__price">{formatCOP(item.displayPriceCOP)}</p>
                          </div>
                          <div className="shopping-market-card__meta-row">
                            {productMeta ? (
                              <p className="shopping-market-card__unit">{productMeta}</p>
                            ) : null}
                          </div>
                        </div>

                        <div className="shopping-market-card__actions">
                          <button
                            type="button"
                            onClick={() => handleToggleProduct(item.id)}
                            className={`shopping-market-card__add${isSelected ? ' shopping-market-card__add--active' : ''}`}
                            aria-label={isSelected
                              ? `Quitar ${item.productTitle} de tu lista`
                              : `Agregar ${item.productTitle} a tu lista`}
                            aria-pressed={isSelected}
                          >
                            {isSelected ? (
                              <span className="shopping-market-card__add-check" aria-hidden="true">✓</span>
                            ) : (
                              <span className="shopping-market-card__add-icon" aria-hidden="true" />
                            )}
                          </button>
                          {item.unlocksRecipes > 0 ? (
                            <span
                              className="shopping-market-card__impact-badge"
                              aria-label={`${item.unlocksRecipes} receta${item.unlocksRecipes !== 1 ? 's' : ''} desbloqueada${item.unlocksRecipes !== 1 ? 's' : ''}`}
                            >
                              {item.unlocksRecipes}
                            </span>
                          ) : null}
                          {item.sourceUrl ? (
                            <a
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="shopping-market-card__price-link"
                              aria-label={`Abrir ${item.productTitle} en D1`}
                            >
                              ↗
                            </a>
                          ) : null}
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}

              {selectedProducts.length > 0 ? <div className="shopping-cart-spacer" aria-hidden="true" /> : null}
            </section>

            {selectedProducts.length > 0 ? (
              <>
                <button
                  type="button"
                  className="shopping-cart-dock animate-fade-in animate-fade-in-delay-3"
                  onClick={() => setIsCartMenuOpen(true)}
                  aria-label={`Abrir carrito con ${selectedProducts.length} productos`}
                >
                  <span className="shopping-cart-dock__badge" aria-hidden="true">
                    {selectedProducts.length}
                  </span>
                  <div className="shopping-cart-dock__summary">
                    <strong className="shopping-cart-dock__count">
                      {selectedProducts.length} producto{selectedProducts.length > 1 ? 's' : ''}
                    </strong>
                    <strong className="shopping-cart-dock__total">{formatCOP(selectedProductsTotal)}</strong>
                    <span className="shopping-cart-dock__copy">
                      {recipesWithCart.readyCount} receta{recipesWithCart.readyCount !== 1 ? 's' : ''} lista{recipesWithCart.readyCount !== 1 ? 's' : ''}
                      {recipesWithCart.almostCount > 0 ? ` • ${recipesWithCart.almostCount} cerca` : ''}
                    </span>
                  </div>
                  <span className="shopping-cart-dock__action">Canasta</span>
                </button>

                {isCartMenuOpen ? (
                  <>
                    <button
                      type="button"
                      className="shopping-cart-sheet-backdrop"
                      aria-label="Cerrar carrito"
                      onClick={() => setIsCartMenuOpen(false)}
                    />
                    <section className="shopping-cart-sheet" aria-label="Carrito seleccionado">
                      <div className="sheet-handle" aria-hidden="true" />
                      <div className="shopping-cart-sheet__header">
                        <div>
                          <span className="section-label">Tu carrito</span>
                          <h2 className="shopping-cart-sheet__title">Lo que vas sumando</h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsCartMenuOpen(false)}
                          className="shopping-cart-sheet__close"
                          aria-label="Cerrar"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="shopping-cart-sheet__summary">
                        <div className="shopping-cart-sheet__stat">
                          <span className="shopping-cart-sheet__stat-label">Aprox.</span>
                          <strong>{formatCOP(selectedProductsTotal)}</strong>
                        </div>
                        <div className="shopping-cart-sheet__stat">
                          <span className="shopping-cart-sheet__stat-label">Recetas listas</span>
                          <strong>{recipesWithCart.readyCount}</strong>
                        </div>
                        <div className="shopping-cart-sheet__stat">
                          <span className="shopping-cart-sheet__stat-label">Casi listas</span>
                          <strong>{recipesWithCart.almostCount}</strong>
                        </div>
                      </div>

                      <div className="shopping-cart-sheet__groups">
                        {groupedSelectedProducts.map((group) => (
                          <div key={group.category} className="shopping-cart-sheet__group">
                            <div className="shopping-cart-sheet__group-head">
                              <span>{group.label}</span>
                              <span>{formatCOP(group.total)}</span>
                            </div>
                            <div className="shopping-cart-sheet__list">
                              {group.items.map((item) => {
                                return (
                                  <div key={item.id} className="shopping-cart-row">
                                    <div className="shopping-cart-row__thumb">
                                      {item.sourceImageUrl ? (
                                        <Image
                                          src={item.sourceImageUrl}
                                          alt={item.productTitle}
                                          width={96}
                                          height={96}
                                          loading="lazy"
                                          className="shopping-cart-row__image"
                                        />
                                      ) : (
                                        <span aria-hidden="true">
                                          {item.visual.emoji}
                                        </span>
                                      )}
                                    </div>

                                    <div className="shopping-cart-row__content">
                                      <h3 className="shopping-cart-row__title">{item.productTitle}</h3>
                                      <p className="shopping-cart-row__meta">
                                        {group.label} · {item.displayPackLabel}
                                      </p>
                                      <strong className="shopping-cart-row__price">{formatCOP(item.displayPriceCOP)}</strong>
                                    </div>

                                    <div className="shopping-cart-row__actions">
                                      <button
                                        type="button"
                                        onClick={() => handleToggleProduct(item.id)}
                                        className="shopping-cart-row__remove"
                                        aria-label={`Quitar ${item.productTitle}`}
                                      >
                                        <svg
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="1.9"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          aria-hidden="true"
                                        >
                                          <path d="M3 6h18" />
                                          <path d="M8 6V4.8c0-.66.54-1.2 1.2-1.2h5.6c.66 0 1.2.54 1.2 1.2V6" />
                                          <path d="M6.8 6l.8 12.2c.05.7.63 1.25 1.33 1.25h6.18c.7 0 1.28-.55 1.33-1.25L17.2 6" />
                                          <path d="M10 10.2v5.6" />
                                          <path d="M14 10.2v5.6" />
                                        </svg>
                                      </button>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  </>
                ) : null}
              </>
            ) : null}
          </>
        )}
      </div>
    </main>
  )
}

export default function CompraMinima() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-xl">🛒 Calculando compra...</div></div>}>
      <CompraContent />
    </Suspense>
  )
}
