import type { Ingredient } from '@/types/ingredient'
import { D1_STORE_CATALOG } from '@/lib/data/d1-store-catalog.generated'
import type { D1StoreCatalogItem, D1StoreCategory } from '@/lib/data/d1-store-catalog.generated'

export type PriceSourceKind = 'd1-monthly-reference' | 'internal-estimate'
export type { D1StoreCatalogItem, D1StoreCategory }

interface D1MonthlyReference {
  ingredientId: string
  normalizedPriceCOP: number
  displayUnitLabel: string
  sourceProductName: string
  sourcePackageLabel: string
  sourcePackagePriceCOP: number
  sourceUrl: string
  sourceImageUrl: string
  normalizationNote: string
}

export interface IngredientShoppingPrice {
  amountCOP: number
  displayUnitLabel: string
  sourceKind: PriceSourceKind
  sourceName: string
  updatedAt: string
  cadenceLabel: string
  isReferenceBased: boolean
  sourceProductName?: string
  sourcePackageLabel?: string
  sourcePackagePriceCOP?: number
  sourceUrl?: string
  sourceImageUrl?: string
  normalizationNote: string
}

export interface ShoppingPriceCoverage {
  referencedCount: number
  fallbackCount: number
  totalCount: number
}

export interface D1CatalogProduct {
  ingredient: Ingredient
  pricing: IngredientShoppingPrice
  displayPriceCOP: number
  displayPackLabel: string
}

const MONTHLY_REFERENCE_UPDATED_AT = '2026-04-04'
const MONTHLY_REFERENCE_SOURCE_NAME = 'Tiendas D1'
const MONTHLY_REFERENCE_SOURCE_URL = 'https://domicilios.tiendasd1.com/'
const MONTHLY_REFERENCE_LABEL = 'Actualizacion mensual'

const D1_MONTHLY_REFERENCES: Record<string, D1MonthlyReference> = {
  'ing-huevo': {
    ingredientId: 'ing-huevo',
    normalizedPriceCOP: 383,
    displayUnitLabel: 'unidad',
    sourceProductName: 'Huevo tipo A Sol Naciente 30 und',
    sourcePackageLabel: '30 und',
    sourcePackagePriceCOP: 11490,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/huevo-tipo-a-sol-naciente-30-und-12000344',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000344/huevo-tipo-a-sol-naciente-12000344-01.png',
    normalizationNote: 'Normalizado desde una cubeta de 30 unidades.',
  },
  'ing-pan-tajado': {
    ingredientId: 'ing-pan-tajado',
    normalizedPriceCOP: 186,
    displayUnitLabel: 'tajada',
    sourceProductName: 'Pan tajado blanco Horneaditos 450 g',
    sourcePackageLabel: '450 g',
    sourcePackagePriceCOP: 2990,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/pan-tajado-blanco-horneaditos-450-grs-12000050',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000050/pan-tajado-blanco-horneaditos-450-grs-01.png',
    normalizationNote: 'Normalizado a una tajada de 28 g aprox.',
  },
  'ing-arepa': {
    ingredientId: 'ing-arepa',
    normalizedPriceCOP: 370,
    displayUnitLabel: 'unidad',
    sourceProductName: 'Arepa blanca 5 und Masmai 500 g',
    sourcePackageLabel: '5 und',
    sourcePackagePriceCOP: 1850,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/arepa-blanca-5-und-masmai-500g-12006920',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006920/arepa-blanca-5und-masmai-500g-12006920-01.png',
    normalizationNote: 'Normalizado desde un paquete de 5 arepas.',
  },
  'ing-arroz': {
    ingredientId: 'ing-arroz',
    normalizedPriceCOP: 551,
    displayUnitLabel: 'taza',
    sourceProductName: 'Arroz estandar Albar 500 grs',
    sourcePackageLabel: '500 g',
    sourcePackagePriceCOP: 1490,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/arroz-estandar-albar-500-grs-12000051',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000051/arroz-estandar-500-grs-01.png',
    normalizationNote: 'Normalizado a una taza cocinada de 185 g aprox.',
  },
  'ing-avena': {
    ingredientId: 'ing-avena',
    normalizedPriceCOP: 990,
    displayUnitLabel: 'taza',
    sourceProductName: 'Avena en hojuela Quaker 400 g',
    sourcePackageLabel: '400 g',
    sourcePackagePriceCOP: 4950,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/avena-en-hojuela-quaker-400-g-12007684',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12007684/avena-en-hojuela-quaker-cereales-12007684-01.png',
    normalizationNote: 'Normalizado a una taza de 80 g aprox.',
  },
  'ing-pasta': {
    ingredientId: 'ing-pasta',
    normalizedPriceCOP: 440,
    displayUnitLabel: '100 g',
    sourceProductName: 'Spaguetti Caprissima 250 grs',
    sourcePackageLabel: '250 g',
    sourcePackagePriceCOP: 1100,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/spaguetti-caprissima-250-grs-12000066',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000066/spaguetti-caprissima-12000066-01.png',
    normalizationNote: 'Normalizado a una porcion de 100 g para receta.',
  },
  'ing-queso': {
    ingredientId: 'ing-queso',
    normalizedPriceCOP: 788,
    displayUnitLabel: '30 g',
    sourceProductName: 'Queso mozzarella tajado Latti 400 g',
    sourcePackageLabel: '400 g',
    sourcePackagePriceCOP: 10500,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/queso-mozzarella-tajado-latti-400-grs-12000084',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000084/queso-mozzarella-tajado-latti-400-grs-01.png',
    normalizationNote: 'Normalizado a una porcion de 30 g para compra minima.',
  },
  'ing-yogur': {
    ingredientId: 'ing-yogur',
    normalizedPriceCOP: 1650,
    displayUnitLabel: '150 g',
    sourceProductName: 'Yogurt con fruta fresa vaso Latti 150 g',
    sourcePackageLabel: '150 g',
    sourcePackagePriceCOP: 1650,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/yogurt-con-fruta-fresa-vaso-latti-150g-12007085',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12007085/yogurt-con-fruta-fresa-vaso-latti-150g-12007085-01.png',
    normalizationNote: 'Se toma una presentacion individual para que el precio sea accionable.',
  },
  'ing-granola': {
    ingredientId: 'ing-granola',
    normalizedPriceCOP: 855,
    displayUnitLabel: '60 g',
    sourceProductName: 'Granola coco y pasas Fit Graan 350 g',
    sourcePackageLabel: '350 g',
    sourcePackagePriceCOP: 4990,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/granola-coco-y-pasas-fit-graan-350-g-12001666',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001666/granola-coco-y-cereales-harinas-y-premezclas-12001666-1.png',
    normalizationNote: 'Normalizado a una porcion de 60 g aprox.',
  },
  'ing-pollo': {
    ingredientId: 'ing-pollo',
    normalizedPriceCOP: 3796,
    displayUnitLabel: '200 g',
    sourceProductName: 'Trozos de pechuga Brasset/NewChiken 500 g',
    sourcePackageLabel: '500 g',
    sourcePackagePriceCOP: 9490,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/trozos-de-pechuga-brassetnewchiken-500g-12001277',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001277/trozos-de-pechuga-brasset-newchiken-500g-01.png',
    normalizationNote: 'Normalizado a una porcion de 200 g aprox.',
  },
  'ing-atun': {
    ingredientId: 'ing-atun',
    normalizedPriceCOP: 3450,
    displayUnitLabel: 'unidad',
    sourceProductName: 'Atun rallado El Navio 170 g',
    sourcePackageLabel: '170 g',
    sourcePackagePriceCOP: 3450,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/atun-rallado-el-navio-170-g-12000389',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000389/atun-rallado-el-navio-170-g-01.png',
    normalizationNote: 'Se toma una lata individual para que el precio sea accionable.',
  },
  'ing-salchicha': {
    ingredientId: 'ing-salchicha',
    normalizedPriceCOP: 1348,
    displayUnitLabel: 'unidad',
    sourceProductName: 'Salchicha campestre Viande 400 gr',
    sourcePackageLabel: '400 g',
    sourcePackagePriceCOP: 8990,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/salchicha-campestre-viande-400-gr-12005613',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005613/salchicha-campestre-viande-400-gr-01.png',
    normalizationNote: 'Normalizado a una salchicha de 60 g aprox.',
  },
  'ing-papa': {
    ingredientId: 'ing-papa',
    normalizedPriceCOP: 990,
    displayUnitLabel: '150 g',
    sourceProductName: 'Papa criolla 1000 g',
    sourcePackageLabel: '1000 g',
    sourcePackagePriceCOP: 6600,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/papa-criolla-1000g-12007453',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12007453/papa-criolla-verduras-y-frutas-12007453-01.png',
    normalizationNote: 'Normalizado a una porcion de 150 g aprox.',
  },
  'ing-banano': {
    ingredientId: 'ing-banano',
    normalizedPriceCOP: 500,
    displayUnitLabel: 'unidad',
    sourceProductName: 'Banano unidad',
    sourcePackageLabel: '1 unidad',
    sourcePackagePriceCOP: 500,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/banano-unidad-12005468',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005468/banano-fruver-12005468-01.png',
    normalizationNote: 'Precio directo por unidad.',
  },
  'ing-cebolla': {
    ingredientId: 'ing-cebolla',
    normalizedPriceCOP: 297,
    displayUnitLabel: '110 g',
    sourceProductName: 'Cebolla cabezona x 1000 g',
    sourcePackageLabel: '1000 g',
    sourcePackagePriceCOP: 2700,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/cebolla-cabezona-x-1000g-12005767',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005767/cebolla-cabezona-fruver-12005767-01.png',
    normalizationNote: 'Normalizado a una unidad de 110 g aprox.',
  },
  'ing-tomate': {
    ingredientId: 'ing-tomate',
    normalizedPriceCOP: 678,
    displayUnitLabel: '120 g',
    sourceProductName: 'Tomate chonto x 1000 g',
    sourcePackageLabel: '1000 g',
    sourcePackagePriceCOP: 5650,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/tomate-chonto-x-1000-g-12005556',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005556/tomate-chonto-fruver-12005556-01.png',
    normalizationNote: 'Normalizado a una unidad de 120 g aprox.',
  },
  'ing-leche': {
    ingredientId: 'ing-leche',
    normalizedPriceCOP: 1028,
    displayUnitLabel: '250 ml',
    sourceProductName: 'Leche deslactosada tetrapak UHT Latti 900 ml',
    sourcePackageLabel: '900 ml',
    sourcePackagePriceCOP: 3700,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/leche-deslactosada-tetrapak-uht-latti-900-ml-12000245',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000245/leche-deslactosada-tetrapak-uht-latti-900-ml-01.png',
    normalizationNote: 'Normalizado a un vaso de 250 ml aprox.',
  },
  'ing-jamon': {
    ingredientId: 'ing-jamon',
    normalizedPriceCOP: 435,
    displayUnitLabel: 'tajada',
    sourceProductName: 'Jamon de cerdo Viande 400 grs',
    sourcePackageLabel: '400 g',
    sourcePackagePriceCOP: 8700,
    sourceUrl: 'https://domicilios.tiendasd1.com/p/jamon-de-cerdo-viande-400-grs-12000077',
    sourceImageUrl: 'https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000077/jamon-de-cerdo-viande-400-grs-01.png',
    normalizationNote: 'Normalizado a una tajada de 20 g aprox.',
  },
}

function getDisplayUnitLabel(ingredient: Ingredient): string {
  if (ingredient.defaultUnit === 'g') {
    return `${ingredient.avgUnitWeightG} g`
  }

  if (ingredient.defaultUnit === 'ml') {
    return `${ingredient.avgUnitWeightG} ml`
  }

  return ingredient.defaultUnit
}

export function estimateShoppingUnitPrice(ingredient: Ingredient): number {
  if (ingredient.defaultUnit === 'g' || ingredient.defaultUnit === 'ml') {
    return Math.round(ingredient.pricePerUnit * ingredient.avgUnitWeightG)
  }

  return ingredient.pricePerUnit
}

export function getIngredientShoppingPrice(ingredient: Ingredient): IngredientShoppingPrice {
  const reference = D1_MONTHLY_REFERENCES[ingredient.id]

  if (reference) {
    return {
      amountCOP: reference.normalizedPriceCOP,
      displayUnitLabel: reference.displayUnitLabel,
      sourceKind: 'd1-monthly-reference',
      sourceName: MONTHLY_REFERENCE_SOURCE_NAME,
      updatedAt: MONTHLY_REFERENCE_UPDATED_AT,
      cadenceLabel: MONTHLY_REFERENCE_LABEL,
      isReferenceBased: true,
      sourceProductName: reference.sourceProductName,
      sourcePackageLabel: reference.sourcePackageLabel,
      sourcePackagePriceCOP: reference.sourcePackagePriceCOP,
      sourceUrl: reference.sourceUrl,
      sourceImageUrl: reference.sourceImageUrl,
      normalizationNote: reference.normalizationNote,
    }
  }

  return {
    amountCOP: estimateShoppingUnitPrice(ingredient),
    displayUnitLabel: getDisplayUnitLabel(ingredient),
    sourceKind: 'internal-estimate',
    sourceName: 'Estimado interno',
    updatedAt: MONTHLY_REFERENCE_UPDATED_AT,
    cadenceLabel: 'Fallback consistente',
    isReferenceBased: false,
    normalizationNote:
      ingredient.defaultUnit === 'g' || ingredient.defaultUnit === 'ml'
        ? `Estimado interno a partir de una porcion de ${getDisplayUnitLabel(ingredient)}.`
        : 'Estimado interno usando la unidad base del ingrediente.',
  }
}

export function getShoppingPriceCoverage(ingredients: Ingredient[]): ShoppingPriceCoverage {
  const referencedCount = ingredients.filter((ingredient) => D1_MONTHLY_REFERENCES[ingredient.id]).length

  return {
    referencedCount,
    fallbackCount: ingredients.length - referencedCount,
    totalCount: ingredients.length,
  }
}

export function getD1CatalogProducts(ingredientMap: Map<string, Ingredient>): D1CatalogProduct[] {
  return Object.values(D1_MONTHLY_REFERENCES)
    .map((reference) => ingredientMap.get(reference.ingredientId))
    .filter((ingredient): ingredient is Ingredient => Boolean(ingredient))
    .map((ingredient) => {
      const pricing = getIngredientShoppingPrice(ingredient)

      return {
        ingredient,
        pricing,
        displayPriceCOP: pricing.sourcePackagePriceCOP ?? pricing.amountCOP,
        displayPackLabel: pricing.sourcePackageLabel ?? pricing.displayUnitLabel,
      }
    })
    .sort((left, right) => left.ingredient.name.localeCompare(right.ingredient.name, 'es'))
}

export function getD1StoreCatalog(): D1StoreCatalogItem[] {
  return D1_STORE_CATALOG
}

export function getMonthlyPriceReferenceMeta() {
  return {
    sourceName: MONTHLY_REFERENCE_SOURCE_NAME,
    updatedAt: MONTHLY_REFERENCE_UPDATED_AT,
    cadenceLabel: MONTHLY_REFERENCE_LABEL,
    sourceUrl: MONTHLY_REFERENCE_SOURCE_URL,
  }
}
