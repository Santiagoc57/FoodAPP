export type D1StoreCategory = 'produce' | 'proteins' | 'dairy' | 'drinks' | 'pantry' | 'bakery'

export interface D1StoreCatalogItem {
  id: string
  sku: string
  category: D1StoreCategory
  name: string
  packagePriceCOP: number
  packageLabel: string
  sourceUrl: string
  sourceImageUrl: string
  linkedIngredientIds: string[]
}

export const D1_STORE_CATALOG_CAPTURED_AT = '2026-04-05'

export const D1_STORE_CATALOG: D1StoreCatalogItem[] = [
  {
    "id": "d1-12002754",
    "sku": "12002754",
    "category": "produce",
    "name": "Aguacate unidad",
    "packagePriceCOP": 6900,
    "packageLabel": "1 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/aguacate-unidad-12002754",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002754/aguacate-fruver-12002754-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006122",
    "sku": "12006122",
    "category": "produce",
    "name": "Aguacate hass unidad",
    "packagePriceCOP": 1550,
    "packageLabel": "1 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/aguacate-hass-unidad-12006122",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006122/aguacate-hass-fruver-12006122-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006188",
    "sku": "12006188",
    "category": "produce",
    "name": "Ahuyama variedad unidad",
    "packagePriceCOP": 1500,
    "packageLabel": "1 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/ahuyama-variedad-unidad-12006188",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006188/ahuyama-fruver-12006188-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002709",
    "sku": "12002709",
    "category": "produce",
    "name": "Ajo malla 3 unidades - 100 g",
    "packagePriceCOP": 1500,
    "packageLabel": "100 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/ajo-malla-3-unidades-100-g-12002709",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002709/ajo-malla-3-unidades---100-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002590",
    "sku": "12002590",
    "category": "produce",
    "name": "Ar\u00e1ndanos 125 g",
    "packagePriceCOP": 6500,
    "packageLabel": "125 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arandanos-125-g-12002590",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002590/arandanos-125g-12002590-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12005468",
    "sku": "12005468",
    "category": "produce",
    "name": "Banano unidad",
    "packagePriceCOP": 500,
    "packageLabel": "1 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/banano-unidad-12005468",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005468/banano-fruver-12005468-01.png",
    "linkedIngredientIds": [
      "ing-banano"
    ]
  },
  {
    "id": "d1-12005767",
    "sku": "12005767",
    "category": "produce",
    "name": "Cebolla cabezona x 1000g",
    "packagePriceCOP": 2700,
    "packageLabel": "1000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cebolla-cabezona-x-1000g-12005767",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005767/cebolla-cabezona-fruver-12005767-01.png",
    "linkedIngredientIds": [
      "ing-cebolla"
    ]
  },
  {
    "id": "d1-12003363",
    "sku": "12003363",
    "category": "produce",
    "name": "Cebolla larga 500 gr",
    "packagePriceCOP": 3700,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cebolla-larga-500-gr-12003363",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003363/cebolla-larga-500-gr-01.png",
    "linkedIngredientIds": [
      "ing-cebolla"
    ]
  },
  {
    "id": "d1-12006186",
    "sku": "12006186",
    "category": "produce",
    "name": "Cebolla roja x 1000 g",
    "packagePriceCOP": 4990,
    "packageLabel": "1000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cebolla-roja-x-1000-g-12006186",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006186/cebolla-roja-fruver-12006186-01.png",
    "linkedIngredientIds": [
      "ing-cebolla"
    ]
  },
  {
    "id": "d1-12006032",
    "sku": "12006032",
    "category": "produce",
    "name": "Champi\u00f1on 250 gr",
    "packagePriceCOP": 7800,
    "packageLabel": "250 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/champinon-250-gr-12006032",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006032/champinon-fruver-12006032-00.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006189",
    "sku": "12006189",
    "category": "produce",
    "name": "Kiwi estuche x 400 g",
    "packagePriceCOP": 9200,
    "packageLabel": "400 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/kiwi-estuche-x-400-g-12006189",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006189/kiwi-estuche-12006189-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12005805",
    "sku": "12005805",
    "category": "produce",
    "name": "Lechuga verde crespa x 180 g",
    "packagePriceCOP": 2650,
    "packageLabel": "180 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/lechuga-verde-crespa-x-180-g-12005805",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005805/lechuga-verde-crespa-180g-12005805-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006220",
    "sku": "12006220",
    "category": "produce",
    "name": "Limon tahiti x 1000 gr",
    "packagePriceCOP": 4900,
    "packageLabel": "1000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/mango-variedad-unidad-12006220",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005541/limon-tahiti-fruver-12005541-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000109",
    "sku": "12000109",
    "category": "produce",
    "name": "Manzana royal gala 1000 grs",
    "packagePriceCOP": 11300,
    "packageLabel": "1000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/manzana-royal-gala-1000-grs-12000109",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000109/manzana-royal-gala-fruver-12000109-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006029",
    "sku": "12006029",
    "category": "produce",
    "name": "Manzana verde 850 g",
    "packagePriceCOP": 10300,
    "packageLabel": "850 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/manzana-verde-850-g-12006029",
    "sourceImageUrl": "https://s",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000182",
    "sku": "12000182",
    "category": "produce",
    "name": "Naranja x 2000 gr",
    "packagePriceCOP": 6100,
    "packageLabel": "2000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/naranja-x-2000-gr-12000182",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000182/naranja-fruver-12000182-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006191",
    "sku": "12006191",
    "category": "produce",
    "name": "Papa capira x 2500 g",
    "packagePriceCOP": 9400,
    "packageLabel": "2500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/papa-capira-x-2500-g-12006191",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006191/papa-capira-fruver-12006191-01.png",
    "linkedIngredientIds": [
      "ing-papa"
    ]
  },
  {
    "id": "d1-12006187",
    "sku": "12006187",
    "category": "produce",
    "name": "Papaya unidad",
    "packagePriceCOP": 3850,
    "packageLabel": "1 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/papaya-unidad-12006187",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006187/papaya-fruver-12006187-01.png",
    "linkedIngredientIds": [
      "ing-papa"
    ]
  },
  {
    "id": "d1-12005876",
    "sku": "12005876",
    "category": "proteins",
    "name": "Surtida de pollo marinada 500g",
    "packagePriceCOP": 5200,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/surtida-de-pollo-marinada-500g-12005876",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005876/surtida-de-pollo-marinada-500g-01.png",
    "linkedIngredientIds": [
      "ing-pollo"
    ]
  },
  {
    "id": "d1-12002595",
    "sku": "12002595",
    "category": "proteins",
    "name": "Filetes de pechuga brasset x 600 g",
    "packagePriceCOP": 16800,
    "packageLabel": "600 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/filetes-de-pechuga-brasset-x-600-g-12002595",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002595/filetes-de-pechuga-brasset-x-600-g-01.png",
    "linkedIngredientIds": [
      "ing-pollo"
    ]
  },
  {
    "id": "d1-12003807",
    "sku": "12003807",
    "category": "proteins",
    "name": "Media gallina do\u00f1a sabrosa 800 g",
    "packagePriceCOP": 10950,
    "packageLabel": "800 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/media-gallina-dona-sabrosa-800-g-12003807",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003807/media-gallina-dona-sabrosa-800-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12001690",
    "sku": "12001690",
    "category": "proteins",
    "name": "Menudencias/v\u00edsceras brasset 500gr",
    "packagePriceCOP": 3850,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/menudenciasvisceras-brasset-500gr-12001690",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001690/menudencias-visceras-brasset-500gr-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12001273",
    "sku": "12001273",
    "category": "proteins",
    "name": "Maxi muslos de pollo brasset 800g",
    "packagePriceCOP": 9990,
    "packageLabel": "800 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/maxi-muslos-de-pollo-brasset-800g-12001273",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001273/maxi-muslos-de-pollo-brasset-800g-01.png",
    "linkedIngredientIds": [
      "ing-pollo"
    ]
  },
  {
    "id": "d1-12001705",
    "sku": "12001705",
    "category": "proteins",
    "name": "Pinchos con tocineta brasset 540g",
    "packagePriceCOP": 17990,
    "packageLabel": "540 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/pinchos-con-tocineta-brasset-540g-12001705",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001705/pinchos-con-tocineta-brasset-540g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002327",
    "sku": "12002327",
    "category": "proteins",
    "name": "Pinchos de pollo apanado brasset 4 und - 200 g",
    "packagePriceCOP": 6590,
    "packageLabel": "200 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/pinchos-de-pollo-apanado-brasset-4-und-200-g-12002327",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002327/pinchos-de-pollo-apanado-brasset-4-und---200-g-01.png",
    "linkedIngredientIds": [
      "ing-pollo"
    ]
  },
  {
    "id": "d1-12001277",
    "sku": "12001277",
    "category": "proteins",
    "name": "Trozos de pechuga brasset/newchiken 500g",
    "packagePriceCOP": 9490,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/trozos-de-pechuga-brassetnewchiken-500g-12001277",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001277/trozos-de-pechuga-brasset-newchiken-500g-01.png",
    "linkedIngredientIds": [
      "ing-pollo"
    ]
  },
  {
    "id": "d1-12005613",
    "sku": "12005613",
    "category": "proteins",
    "name": "Salchicha campestre viand\u00e9 400 gr",
    "packagePriceCOP": 8990,
    "packageLabel": "400 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/salchicha-campestre-viande-400-gr-12005613",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12",
    "linkedIngredientIds": [
      "ing-salchicha"
    ]
  },
  {
    "id": "d1-12000298",
    "sku": "12000298",
    "category": "proteins",
    "name": "Chorizo santarrosano viand\u00e9 225 g",
    "packagePriceCOP": 7400,
    "packageLabel": "225 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/chorizo-santarrosano-viande-225-g-12000298",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000298/chorizo-santarrosano-viande-225-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006283",
    "sku": "12006283",
    "category": "proteins",
    "name": "Chorizo antioque\u00f1o viand\u00e9 225g",
    "packagePriceCOP": 7990,
    "packageLabel": "225 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/chorizo-antioqueno-viande-225g-12006283",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006283/chorizo-antioqueno-viande-225g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006286",
    "sku": "12006286",
    "category": "proteins",
    "name": "Chorizo con ternera viand\u00e9 225g",
    "packagePriceCOP": 7200,
    "packageLabel": "225 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/chorizo-con-ternera-viande-225g-12006286",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006286/chorizo-con-ternera-viande-225g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000108",
    "sku": "12000108",
    "category": "proteins",
    "name": "Morcilla viand\u00e9 500 grs",
    "packagePriceCOP": 8800,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/morcilla-viande-500-grs-12000108",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000108/morcilla-viande-500-grs-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002503",
    "sku": "12002503",
    "category": "proteins",
    "name": "Butifarra viande 500 g",
    "packagePriceCOP": 7600,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/butifarra-viande-500-g-12002503",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002503/butifarra-viande-500-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12005816",
    "sku": "12005816",
    "category": "proteins",
    "name": "Salchicha tradicional viande 400 g",
    "packagePriceCOP": 6400,
    "packageLabel": "400 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/salchicha-tradicional-viande-400-g-12005816",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005816/salchicha-tradicional-viande-400-g-01.png",
    "linkedIngredientIds": [
      "ing-salchicha"
    ]
  },
  {
    "id": "d1-12000077",
    "sku": "12000077",
    "category": "proteins",
    "name": "Jam\u00f3n de cerdo viand\u00e9 400 grs",
    "packagePriceCOP": 8700,
    "packageLabel": "400 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/jamon-de-cerdo-viande-400-grs-12000077",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd",
    "linkedIngredientIds": [
      "ing-jamon"
    ]
  },
  {
    "id": "d1-12006809",
    "sku": "12006809",
    "category": "proteins",
    "name": "Salchicha manguera viand\u00e9 1000g",
    "packagePriceCOP": 13750,
    "packageLabel": "1000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/salchicha-manguera-viande-1000g-12006809",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006809/salchicha-manguera-vi",
    "linkedIngredientIds": [
      "ing-salchicha"
    ]
  },
  {
    "id": "d1-12000913",
    "sku": "12000913",
    "category": "proteins",
    "name": "Salchicha minimanguera viand\u00e9 480 g",
    "packagePriceCOP": 6990,
    "packageLabel": "480 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/salchicha-minimanguera-viande-480-g-12000913",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000913/salchicha-minimanguera-viande-480-g-01.png",
    "linkedIngredientIds": [
      "ing-salchicha"
    ]
  },
  {
    "id": "d1-12006599",
    "sku": "12006599",
    "category": "proteins",
    "name": "Carne de res para asar red cut 500 g",
    "packagePriceCOP": 19500,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/carne-de-res-para-asar-red-cut-500-g-12006599",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006599/carne-d",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006572",
    "sku": "12006572",
    "category": "proteins",
    "name": "Costilla carnuda de res red cut 500 g",
    "packagePriceCOP": 10850,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/costilla-carnuda-de-res-red-cut-500-g-12006572",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006572/costilla-carnuda-de-res-red-cut-500-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006276",
    "sku": "12006276",
    "category": "proteins",
    "name": "Sudar de res red cut 500g",
    "packagePriceCOP": 16100,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/sudar-de-res-red-cut-500g-12006276",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006276/sudar-de-res-red-cut-500g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006665",
    "sku": "12006665",
    "category": "proteins",
    "name": "Costilla de cerdo red cut x 800g",
    "packagePriceCOP": 18450,
    "packageLabel": "800 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/costilla-de-cerdo-red-cut-x-800g-12006665",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006665/costilla",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006706",
    "sku": "12006706",
    "category": "proteins",
    "name": "Salm\u00f3n ahumado 70g",
    "packagePriceCOP": 10950,
    "packageLabel": "70 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/salmon-ahumado-70g-12006706",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006706/salmon-ahumado-12006706-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006571",
    "sku": "12006571",
    "category": "proteins",
    "name": "Hamburguesa de res red cut 480g",
    "packagePriceCOP": 12500,
    "packageLabel": "480 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/hamburguesa-de-res-red-cut-480g-12006571",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006571/hamburguesa-de-res-red-cut-480g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000303",
    "sku": "12000303",
    "category": "proteins",
    "name": "Huevos de codorniz sol naciente 24 und",
    "packagePriceCOP": 5300,
    "packageLabel": "24 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/huevos-de-codorniz-sol-naciente-24-und-12000303",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000303/huevos-de-codorniz-sol-naciente-24-und-01.png",
    "linkedIngredientIds": [
      "ing-huevo"
    ]
  },
  {
    "id": "d1-12003315",
    "sku": "12003315",
    "category": "proteins",
    "name": "Huevo tipo aa sol naciente 30 und",
    "packagePriceCOP": 14990,
    "packageLabel": "30 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/huevo-tipo-aa-sol-naciente-30-und-12003315",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003315/huevo-tipo-aa-12003315-01.png",
    "linkedIngredientIds": [
      "ing-huevo"
    ]
  },
  {
    "id": "d1-12000291",
    "sku": "12000291",
    "category": "proteins",
    "name": "Huevo tipo aa sol naciente 12 und",
    "packagePriceCOP": 7490,
    "packageLabel": "12 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/huevo-tipo-aa-sol-naciente-12-und-12000291",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000291/huevo-tipo-aa-sol-naciente-12-und-01.png",
    "linkedIngredientIds": [
      "ing-huevo"
    ]
  },
  {
    "id": "d1-12005690",
    "sku": "12005690",
    "category": "proteins",
    "name": "Duopack at\u00fan en agua c f 160 g neto",
    "packagePriceCOP": 5990,
    "packageLabel": "104 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/duopack-atun-en-agua-c-f-160-g-neto-12005690",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005690/duopack-atun-en-agua-c-f-160-g-neto-01.png",
    "linkedIngredientIds": [
      "ing-atun"
    ]
  },
  {
    "id": "d1-12004370",
    "sku": "12004370",
    "category": "proteins",
    "name": "At\u00fan en agua carlo forte 170 g neto",
    "packagePriceCOP": 4450,
    "packageLabel": "110.5 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/atun-en-agua-carlo-forte-170-g-neto-12004370",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004370/atun-en-agua-carlo-forte-170-g-neto-01.png",
    "linkedIngredientIds": [
      "ing-atun"
    ]
  },
  {
    "id": "d1-12000801",
    "sku": "12000801",
    "category": "proteins",
    "name": "Ensalada at\u00fan con vegetales y ma\u00edz carlo forte 160 g",
    "packagePriceCOP": 5490,
    "packageLabel": "120 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/ensalada-atun-con-vegetales-y-maiz-carlo-forte-160-g-12000801",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000801/ensalada-atun-con-vegetales-y-maiz-carlo-forte-160-g-01.png",
    "linkedIngredientIds": [
      "ing-atun"
    ]
  },
  {
    "id": "d1-12000389",
    "sku": "12000389",
    "category": "proteins",
    "name": "At\u00fan rallado el nav\u00edo 170 g",
    "packagePriceCOP": 3450,
    "packageLabel": "111 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/atun-rallado-el-navio-170-g-12000389",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000389/atun-rallado-el-navio-170-g-01.png",
    "linkedIngredientIds": [
      "ing-atun"
    ]
  },
  {
    "id": "d1-12004360",
    "sku": "12004360",
    "category": "proteins",
    "name": "At\u00fan en aceite carlo forte 170 g neto",
    "packagePriceCOP": 5400,
    "packageLabel": "110.5 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/atun-en-aceite-carlo-forte-170-g-neto-12004360",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004360/atun-en-aceite-carlo-forte-170-g-neto-01.png",
    "linkedIngredientIds": [
      "ing-atun"
    ]
  },
  {
    "id": "d1-12004368",
    "sku": "12004368",
    "category": "proteins",
    "name": "Duopack at\u00fan a.oliva cf 160 g neto",
    "packagePriceCOP": 7990,
    "packageLabel": "104 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/duopack-atun-aoliva-cf-160-g-neto-12004368",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004368/duopack-atun-a.oliva-cf-160-g-neto-01.png",
    "linkedIngredientIds": [
      "ing-atun"
    ]
  },
  {
    "id": "d1-12000117",
    "sku": "12000117",
    "category": "proteins",
    "name": "Brevas enteras en almibar ainoa 560 g x 1 und",
    "packagePriceCOP": 10500,
    "packageLabel": "320 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/brevas-enteras-en-almibar-ainoa-560-g-x-1-und-12000117",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000117/brevas-enteras-en-almibar-ainoa-12000117-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000914",
    "sku": "12000914",
    "category": "proteins",
    "name": "Aceituna des/pimien bolsa ainoa 180 gr",
    "packagePriceCOP": 3800,
    "packageLabel": "70 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/aceituna-despimien-bolsa-ainoa-180-gr-12000914",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000914/aceituna-des-pimien-bolsa-ainoa-180-gr-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006667",
    "sku": "12006667",
    "category": "dairy",
    "name": "Leche s\u00faper cremosa latti x900ml",
    "packagePriceCOP": 4650,
    "packageLabel": "900 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/leche-super-cremosa-latti-x900ml-12006667",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006667/leche-super-cremosa-latti-x900ml-01.png",
    "linkedIngredientIds": [
      "ing-leche"
    ]
  },
  {
    "id": "d1-12001742",
    "sku": "12001742",
    "category": "dairy",
    "name": "Leche deslactosada descremada larga vida en tetra pak latti 900 ml",
    "packagePriceCOP": 3900,
    "packageLabel": "900 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/leche-deslactosada-descremada-larga-vida-en-tetra-pak-latti-900-ml-12001742",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001742/leche-deslactosada-descremada-larga-vida-en-tetra-pak-latti-900-ml-01.png",
    "linkedIngredientIds": [
      "ing-leche"
    ]
  },
  {
    "id": "d1-12005778",
    "sku": "12005778",
    "category": "dairy",
    "name": "Leche equilibrio tetrapak uhtlatti 900ml",
    "packagePriceCOP": 3300,
    "packageLabel": "900 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/leche-equilibrio-tetrapak-uhtlatti-900ml-12005778",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005778/leche-equilibrio-tetrapak-uhtlatti-900ml-01.png",
    "linkedIngredientIds": [
      "ing-leche"
    ]
  },
  {
    "id": "d1-12000543",
    "sku": "12000543",
    "category": "dairy",
    "name": "Leche entera tetrapak uht latti 900 ml",
    "packagePriceCOP": 3500,
    "packageLabel": "900 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/leche-entera-tetrapak-uht-latti-900-ml-12000543",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000543/leche-entera-tetrapak-uht-latti-900-ml-01.png",
    "linkedIngredientIds": [
      "ing-leche"
    ]
  },
  {
    "id": "d1-12003216",
    "sku": "12003216",
    "category": "dairy",
    "name": "Leche entera tetra pak latti 200ml",
    "packagePriceCOP": 1250,
    "packageLabel": "200 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/leche-entera-tetra-pak-latti-200ml-12003216",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003216/leche-entera-tetra-pak-latti-200ml-01.png",
    "linkedIngredientIds": [
      "ing-leche"
    ]
  },
  {
    "id": "d1-12002152",
    "sku": "12002152",
    "category": "dairy",
    "name": "Leches saborizadas chocolate larga vida en tetra pak latti 3 un 600 ml",
    "packagePriceCOP": 4900,
    "packageLabel": "600 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/leches-saborizadas-chocolate-larga-vida-en-tetra-pak-latti-3-un-600-ml-12002152",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002152/leches-saborizadas-chocolate-larga-vida-en-tetra-pak-latti-3-un-600-ml-01.png",
    "linkedIngredientIds": [
      "ing-leche"
    ]
  },
  {
    "id": "d1-12000245",
    "sku": "12000245",
    "category": "dairy",
    "name": "Leche deslactosada tetrapak uht latti 900 ml",
    "packagePriceCOP": 3700,
    "packageLabel": "900 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/leche-deslactosada-tetrapak-uht-latti-900-ml-12000245",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000245/leche-deslactosada-tetrapak-uht-latti-900-ml-01.png",
    "linkedIngredientIds": [
      "ing-leche"
    ]
  },
  {
    "id": "d1-12005811",
    "sku": "12005811",
    "category": "dairy",
    "name": "Leche en polvo descremada latti x 350gr",
    "packagePriceCOP": 9350,
    "packageLabel": "350 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/leche-en-polvo-descremada-latti-x-350gr-12005811",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005811/leche-en-polvo-descremada-latti-x-350gr-01.png",
    "linkedIngredientIds": [
      "ing-leche"
    ]
  },
  {
    "id": "d1-12005250",
    "sku": "12005250",
    "category": "dairy",
    "name": "Queso suizo ghalia 140 gr",
    "packagePriceCOP": 8300,
    "packageLabel": "140 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/queso-suizo-ghalia-140-gr-12005250",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005250/queso-suizo-ghalia-140-gr-01.png",
    "linkedIngredientIds": [
      "ing-queso"
    ]
  },
  {
    "id": "d1-12005249",
    "sku": "12005249",
    "category": "dairy",
    "name": "Queso provolone/colby ghalia 115 gr",
    "packagePriceCOP": 8990,
    "packageLabel": "115 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/queso-provolonecolby-ghalia-115-gr-12005249",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005249/queso-provolone-ghalia-115-gr-01.png",
    "linkedIngredientIds": [
      "ing-queso"
    ]
  },
  {
    "id": "d1-12005248",
    "sku": "12005248",
    "category": "dairy",
    "name": "Queso muenster/gouda ghalia 150 gr",
    "packagePriceCOP": 8990,
    "packageLabel": "150 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/queso-muenstergouda-ghalia-150-gr-12005248",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005248/queso-muenster-gouda-ghalia-150-gr-01.png",
    "linkedIngredientIds": [
      "ing-queso"
    ]
  },
  {
    "id": "d1-12005247",
    "sku": "12005247",
    "category": "dairy",
    "name": "Queso holandes ghalia 150 gr",
    "packagePriceCOP": 8990,
    "packageLabel": "150 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/queso-holandes-ghalia-150-gr-12005247",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005247/queso-holandes-ghalia-12005247-01.png",
    "linkedIngredientIds": [
      "ing-queso"
    ]
  },
  {
    "id": "d1-12004326",
    "sku": "12004326",
    "category": "dairy",
    "name": "Queso ghalia brie creamy 125gr",
    "packagePriceCOP": 12800,
    "packageLabel": "125 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/queso-ghalia-brie-creamy-125gr-12004326",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004326/queso-ghalia-brie-creamy-12004326-01.png",
    "linkedIngredientIds": [
      "ing-queso"
    ]
  },
  {
    "id": "d1-12000523",
    "sku": "12000523",
    "category": "dairy",
    "name": "Imitaci\u00f3n queso en lonchas sabor americano 272 g",
    "packagePriceCOP": 6550,
    "packageLabel": "272 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/imitacion-queso-en-lonchas-sabor-americano-272-g-12000523",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000523/imitacion-queso-en-lonchas-sabor-americano-272-g-01.png",
    "linkedIngredientIds": [
      "ing-queso"
    ]
  },
  {
    "id": "d1-12000522",
    "sku": "12000522",
    "category": "dairy",
    "name": "Imitaci\u00f3n queso en lonchas sabor mozzarella 272 g",
    "packagePriceCOP": 6550,
    "packageLabel": "272 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/imitacion-queso-en-lonchas-sabor-mozzarella-272-g-12000522",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000522/imitacion-queso-en-lonchas-sabor-mozzarella-272-g-01.png",
    "linkedIngredientIds": [
      "ing-queso"
    ]
  },
  {
    "id": "d1-12005956",
    "sku": "12005956",
    "category": "dairy",
    "name": "Quesadillo relleno latteria 65g surtido",
    "packagePriceCOP": 2950,
    "packageLabel": "65 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/quesadillo-relleno-latteria-65g-surtido-12005956",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005956/quesadillo-relleno-latteria-65g-surtido-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000146",
    "sku": "12000146",
    "category": "dairy",
    "name": "Bebida l\u00e1ctea sabor fresa latti 1000 ml",
    "packagePriceCOP": 4250,
    "packageLabel": "1000 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/bebida-lactea-sabor-fresa-latti-1000-ml-12000146",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000146/bebida-lactea-sabor-fresa-latti-1000-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000064",
    "sku": "12000064",
    "category": "dairy",
    "name": "Bebida l\u00e1ctea sabor fresa latti 200 ml",
    "packagePriceCOP": 1100,
    "packageLabel": "200 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/bebida-lactea-sabor-fresa-latti-200-ml-12000064",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000064/bebida-lactea-sabor-fresa-latti-200-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000155",
    "sku": "12000155",
    "category": "dairy",
    "name": "Bebida l\u00e1ctea sabor melocot\u00f3n latti 1000 ml",
    "packagePriceCOP": 4250,
    "packageLabel": "1000 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/bebida-lactea-sabor-melocoton-latti-1000-ml-12000155",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000155/bebida-lactea-sabor-melocoton-latti-1000-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000065",
    "sku": "12000065",
    "category": "dairy",
    "name": "Bebida l\u00e1ctea sabor melocot\u00f3n latti 200 ml",
    "packagePriceCOP": 1100,
    "packageLabel": "200 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/bebida-lactea-sabor-melocoton-latti-200-ml-12000065",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000065/bebida-lactea-sabor-melocoton-latti-200-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12004952",
    "sku": "12004952",
    "category": "dairy",
    "name": "Bonyurt black alpina 173 grs",
    "packagePriceCOP": 4750,
    "packageLabel": "173 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/bonyurt-black-alpina-173-grs-12004952",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004952/bonyurt-black-alpina-173-grs-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000149",
    "sku": "12000149",
    "category": "dairy",
    "name": "Fioccoso cereal azucarado",
    "packagePriceCOP": 2150,
    "packageLabel": "170 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/fioccoso-cereal-azucarado-12000149",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000149/fioccoso-cereal-azucarado-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12001261",
    "sku": "12001261",
    "category": "dairy",
    "name": "Fioccoso cereal chocolate",
    "packagePriceCOP": 2150,
    "packageLabel": "170 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/fioccoso-cereal-chocolate-12001261",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockim",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12003687",
    "sku": "12003687",
    "category": "dairy",
    "name": "Fioccoso yogurt trufus 173 gr",
    "packagePriceCOP": 2850,
    "packageLabel": "173 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/fioccoso-yogurt-trufus-173-gr-12003687",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003687/fioccoso-yogurt-trufus-173-gr-01.png",
    "linkedIngredientIds": [
      "ing-yogur"
    ]
  },
  {
    "id": "d1-12003418",
    "sku": "12003418",
    "category": "drinks",
    "name": "Agua con gas limonada omi 1700 ml",
    "packagePriceCOP": 2400,
    "packageLabel": "1700 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/agua-con-gas-limonada-omi-1700-ml-12003418",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003418/agua-con-gas-limonada-omi-1700-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12003265",
    "sku": "12003265",
    "category": "drinks",
    "name": "Agua saborizada maracuy\u00e1 omi 1700 ml",
    "packagePriceCOP": 2400,
    "packageLabel": "1700 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/agua-saborizada-maracuya-omi-1700-ml-12003265",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003265/agua-saborizada-maracuya-omi-1700-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000489",
    "sku": "12000489",
    "category": "drinks",
    "name": "Agua con gas omi 600 ml",
    "packagePriceCOP": 890,
    "packageLabel": "600 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/agua-con-gas-omi-600-ml-12000489",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000489/agua-con-gas-omi-600-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000730",
    "sku": "12000730",
    "category": "drinks",
    "name": "Agua natural con aloe omi 500 ml",
    "packagePriceCOP": 3350,
    "packageLabel": "500 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/agua-natural-con-aloe-omi-500-ml-12000730",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000730/0145agua-natural-con-bebidas-liquidas-12000730-3.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12001918",
    "sku": "12001918",
    "category": "drinks",
    "name": "Agua saborizada lim\u00f3n omi 1700 ml",
    "packagePriceCOP": 2400,
    "packageLabel": "1700 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/agua-saborizada-limon-omi-1700-ml-12001918",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001918/agua-saborizada-limon-omi-1700-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000403",
    "sku": "12000403",
    "category": "drinks",
    "name": "Agua sin gas omi 1000 ml",
    "packagePriceCOP": 950,
    "packageLabel": "1000 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/agua-sin-gas-omi-1000-ml-12000403",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000403/agua-sin-gas-omi-1000-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12004176",
    "sku": "12004176",
    "category": "drinks",
    "name": "Bebida gasificada t\u00f3nica izots 269 ml",
    "packagePriceCOP": 2350,
    "packageLabel": "269 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/bebida-gasificada-tonica-izots-269-ml-12004176",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004176/bebida-gasificada-tonica-bebidas-liquidas-12004176-1.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000329",
    "sku": "12000329",
    "category": "drinks",
    "name": "Bebida hidratante sabor mandarina drink a 600 ml",
    "packagePriceCOP": 1600,
    "packageLabel": "600 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/bebida-hidratante-sabor-mandarina-drink-a-600-ml-12000329",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000329/bebida-hidratante-sabor-mandarina-drink-a-600-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002693",
    "sku": "12002693",
    "category": "drinks",
    "name": "Gaseosa coca cola sin az\u00facar 1750 ml",
    "packagePriceCOP": 6490,
    "packageLabel": "1750 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/gaseosa-coca-cola-sin-azucar-1750-ml-12002693",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002693/coca-cola-sin-bebidas-liquidas-12002693-1.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12005528",
    "sku": "12005528",
    "category": "drinks",
    "name": "Combo gaseosa coca cola x2 und 2.5l",
    "packagePriceCOP": 14950,
    "packageLabel": "5000 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/combo-gaseosa-coca-cola-x2-und-25l-12005528",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005528/combo-gaseosa-coca-cola-x2-und-12005528-00.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002106",
    "sku": "12002106",
    "category": "drinks",
    "name": "Gaseosa coca cola 1750 ml",
    "packagePriceCOP": 6490,
    "packageLabel": "1750 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/gaseosa-coca-cola-1750-ml-12002106",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002106/gaseosa-coca-cola-1750-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12004548",
    "sku": "12004548",
    "category": "drinks",
    "name": "Gaseosa coca cola pet 250ml",
    "packagePriceCOP": 2150,
    "packageLabel": "250 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/gaseosa-coca-cola-pet-250ml-12004548",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004548/gaseosa-coca-cola-bebidas-liquidas-12004548-1.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12004549",
    "sku": "12004549",
    "category": "drinks",
    "name": "Gaseosa coca cola sin azucar pet 250ml",
    "packagePriceCOP": 1350,
    "packageLabel": "250 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/gaseosa-coca-cola-sin-azucar-pet-250ml-12004549",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004549/gaseosa-coca-cola-bebidas-liquidas-12004549-1.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000377",
    "sku": "12000377",
    "category": "drinks",
    "name": "Gaseosa cola manzana izots 1700ml",
    "packagePriceCOP": 2990,
    "packageLabel": "1700 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/gaseosa-cola-manzana-izots-1700ml-12000377",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000377/gaseosa-cola-manzana-bebidas-liquidas-12000377-1.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002197",
    "sku": "12002197",
    "category": "drinks",
    "name": "Jugo de lim\u00f3n tree fruts 250 ml",
    "packagePriceCOP": 2990,
    "packageLabel": "250 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/jugo-de-limon-tree-fruts-250-ml-12002197",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002197/jugo-de-limon-tree-fruts-250-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000444",
    "sku": "12000444",
    "category": "drinks",
    "name": "Jugo de mandarina tree fruts 1000 ml",
    "packagePriceCOP": 7490,
    "packageLabel": "1000 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/jugo-de-mandarina-tree-fruts-1000-ml-12000444",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000444/jugo-de-mandarina-tree-fruts-1000-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12004550",
    "sku": "12004550",
    "category": "drinks",
    "name": "Jugo del valle frutas citricas 1500ml",
    "packagePriceCOP": 3800,
    "packageLabel": "1500 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/jugo-del-valle-frutas-citricas-1500ml-12004550",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004550/jugo-del-valle-bebidas-liquidas-12004550-1.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000380",
    "sku": "12000380",
    "category": "drinks",
    "name": "Jugo de naranja fresco tree fruts 1000 ml",
    "packagePriceCOP": 5990,
    "packageLabel": "1000 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/jugo-de-naranja-fresco-tree-fruts-1000-ml-12000380",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockima",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002333",
    "sku": "12002333",
    "category": "drinks",
    "name": "Limonada de panela 1000 ml",
    "packagePriceCOP": 4200,
    "packageLabel": "1000 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/limonada-de-panela-1000-ml-12002333",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002333/limonada-de-panela-1000-ml-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000729",
    "sku": "12000729",
    "category": "drinks",
    "name": "N\u00e9ctares sabores surtidos tree fruts 6 und - 200 ml",
    "packagePriceCOP": 5990,
    "packageLabel": "1200 ml",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/nectares-sabores-surtidos-tree-fruts-6-und-200-ml-12000729",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000729/nectares-sabores-surtidos-bebidas-liquidas-12000729-1.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000302",
    "sku": "12000302",
    "category": "drinks",
    "name": "Arom\u00e1ticas kanpur 20 und - 15 g",
    "packagePriceCOP": 1990,
    "packageLabel": "20 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/aromaticas-kanpur-20-und-15-g-12000302",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000302/aromatica-bolsas-kanpur-bebidas-secas-12000302-0.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12003459",
    "sku": "12003459",
    "category": "drinks",
    "name": "Arom\u00e1tica decisi\u00f3n natural jaibel 20 bolsas",
    "packagePriceCOP": 6950,
    "packageLabel": "20 und",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/aromatica-decision-natural-jaibel-20-bolsas-12003459",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003459/aromatica-decision-natural-bebidas-secas-12003459-0.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000490",
    "sku": "12000490",
    "category": "drinks",
    "name": "Caf\u00e9 instant\u00e1neo descafeinado viejo molino 85 g",
    "packagePriceCOP": 10950,
    "packageLabel": "85 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cafe-instantaneo-descafeinado-viejo-molino-85-g-12000490",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000490/cafe-descaf-instantan-bebidas-secas-12000490-1.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12005578",
    "sku": "12005578",
    "category": "drinks",
    "name": "Caf\u00e9 instan/liofiliza viejo molino 85 gr",
    "packagePriceCOP": 11900,
    "packageLabel": "85 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cafe-instanliofiliza-viejo-molino-85-gr-12005578",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005578/cafe-instan-liofiliza-viejo-molino-85-gr-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000333",
    "sku": "12000333",
    "category": "drinks",
    "name": "Caf\u00e9 instant\u00e1neo granulado viejo molino 85 g",
    "packagePriceCOP": 9650,
    "packageLabel": "85 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cafe-instantaneo-granulado-viejo-molino-85-g-12000333",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000333/cafe-instantaneo-granulado-viejo-molino-85-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000200",
    "sku": "12000200",
    "category": "drinks",
    "name": "Caf\u00e9 instant\u00e1neo viejo molino 85 g",
    "packagePriceCOP": 8750,
    "packageLabel": "85 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cafe-instantaneo-viejo-molino-85-g-12000200",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000200/cafe-instantaneo-viejo-bebidas-secas-12000200-2.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000249",
    "sku": "12000249",
    "category": "pantry",
    "name": "Az\u00facar blanca 1000 grs",
    "packagePriceCOP": 3650,
    "packageLabel": "1000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/azucar-blanca-1000-grs-12000249",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000249/azucar-blanca-1000-grs-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002073",
    "sku": "12002073",
    "category": "pantry",
    "name": "Arroz diana 500 g",
    "packagePriceCOP": 1800,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arroz-diana-500-g-12002073",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002073/arroz-diana-500-g-01.png",
    "linkedIngredientIds": [
      "ing-arroz"
    ]
  },
  {
    "id": "d1-12002541",
    "sku": "12002541",
    "category": "pantry",
    "name": "Arroz econ\u00f3mico albar 2000 grs",
    "packagePriceCOP": 5100,
    "packageLabel": "2000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arroz-economico-albar-2000-grs-12002541",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002541/arroz-economico-2000-grs-01.png",
    "linkedIngredientIds": [
      "ing-arroz"
    ]
  },
  {
    "id": "d1-12005770",
    "sku": "12005770",
    "category": "pantry",
    "name": "Arroz est\u00e1ndar albar 2500g",
    "packagePriceCOP": 7400,
    "packageLabel": "2500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arroz-estandar-albar-2500g-12005770",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005770/arroz-estandar-2500g-01.png",
    "linkedIngredientIds": [
      "ing-arroz"
    ]
  },
  {
    "id": "d1-12000051",
    "sku": "12000051",
    "category": "pantry",
    "name": "Arroz est\u00e1ndar albar 500 grs",
    "packagePriceCOP": 1490,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arroz-estandar-albar-500-grs-12000051",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000051/arroz-estandar-500-grs-01.png",
    "linkedIngredientIds": [
      "ing-arroz"
    ]
  },
  {
    "id": "d1-12003653",
    "sku": "12003653",
    "category": "pantry",
    "name": "Arroz integral diana 1.000 g",
    "packagePriceCOP": 4500,
    "packageLabel": "1000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arroz-integral-diana-1000-g-12003653",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003653/arroz-integral-diana-1.000-g-01.png",
    "linkedIngredientIds": [
      "ing-arroz"
    ]
  },
  {
    "id": "d1-12000083",
    "sku": "12000083",
    "category": "pantry",
    "name": "Arroz premium albar 1000 grs",
    "packagePriceCOP": 3790,
    "packageLabel": "1000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arroz-premium-albar-1000-grs-12000083",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000083/arroz-premium-1000-grs-01.png",
    "linkedIngredientIds": [
      "ing-arroz"
    ]
  },
  {
    "id": "d1-12002416",
    "sku": "12002416",
    "category": "pantry",
    "name": "Arroz premium albar 2500 g",
    "packagePriceCOP": 9350,
    "packageLabel": "2500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arroz-premium-albar-2500-g-12002416",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002416/arroz-premium-2500-g-01.png",
    "linkedIngredientIds": [
      "ing-arroz"
    ]
  },
  {
    "id": "d1-12004677",
    "sku": "12004677",
    "category": "pantry",
    "name": "Arroz sabor a coco diana 1.000 g",
    "packagePriceCOP": 6300,
    "packageLabel": "1000 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arroz-sabor-a-coco-diana-1000-g-12004677",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12004677/arroz-sabor-a-coco-diana-1.000-g-01.png",
    "linkedIngredientIds": [
      "ing-arroz"
    ]
  },
  {
    "id": "d1-12000039",
    "sku": "12000039",
    "category": "pantry",
    "name": "Arveja el estio 500 grs",
    "packagePriceCOP": 1850,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arveja-el-estio-500-grs-12000039",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000039/arveja-el-estio-500-grs-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000103",
    "sku": "12000103",
    "category": "pantry",
    "name": "Cabello de \u00e1ngel capr\u00edssima 250 grs",
    "packagePriceCOP": 1100,
    "packageLabel": "250 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cabello-de-angel-caprissima-250-grs-12000103",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000103/cabello-de-angel-caprissima-12000103-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12005193",
    "sku": "12005193",
    "category": "pantry",
    "name": "Fusilli deliziare x 500 g",
    "packagePriceCOP": 3990,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/fusilli-deliziare-x-500-g-12005193",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005193/fusilli-deliziare-x-500-g-01.png",
    "linkedIngredientIds": [
      "ing-pasta"
    ]
  },
  {
    "id": "d1-12003335",
    "sku": "12003335",
    "category": "pantry",
    "name": "Macarr\u00f3n con salsa de queso doria 210 g",
    "packagePriceCOP": 3990,
    "packageLabel": "210 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/macarron-con-salsa-de-queso-doria-210-g-12003335",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003335/macarron-con-salsa-de-queso-doria-210-g-01.png",
    "linkedIngredientIds": [
      "ing-queso",
      "ing-pasta"
    ]
  },
  {
    "id": "d1-12000287",
    "sku": "12000287",
    "category": "pantry",
    "name": "Penne deliziare 500 g",
    "packagePriceCOP": 3990,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/penne-deliziare-500-g-12000287",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000287/penne-deliziare-500-g-01.png",
    "linkedIngredientIds": [
      "ing-pasta"
    ]
  },
  {
    "id": "d1-12000066",
    "sku": "12000066",
    "category": "pantry",
    "name": "Spaguetti capr\u00edssima 250 grs",
    "packagePriceCOP": 1100,
    "packageLabel": "250 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/spaguetti-caprissima-250-grs-12000066",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000066/spaguetti-caprissima-12000066-01.png",
    "linkedIngredientIds": [
      "ing-pasta"
    ]
  },
  {
    "id": "d1-12000645",
    "sku": "12000645",
    "category": "pantry",
    "name": "Pasta para lasagna deliziare x 450 gr",
    "packagePriceCOP": 5990,
    "packageLabel": "450 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/pasta-para-lasagna-deliziare-x-450-gr-12000645",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000645/pasta-para-lasagna-deliziare-12000645-01.png",
    "linkedIngredientIds": [
      "ing-pasta"
    ]
  },
  {
    "id": "d1-12007843",
    "sku": "12007843",
    "category": "pantry",
    "name": "Fideo doria 275 g",
    "packagePriceCOP": 2150,
    "packageLabel": "275 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/fideo-doria-275-g-12007843",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12007843/fideos-doria-12007843-01.png",
    "linkedIngredientIds": [
      "ing-pasta"
    ]
  },
  {
    "id": "d1-12007851",
    "sku": "12007851",
    "category": "pantry",
    "name": "Concha doria 275g",
    "packagePriceCOP": 2150,
    "packageLabel": "275 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/concha-doria-275g-12007851",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12007851/conchas-doria-12007851-01.png",
    "linkedIngredientIds": [
      "ing-pasta"
    ]
  },
  {
    "id": "d1-12000394",
    "sku": "12000394",
    "category": "pantry",
    "name": "Aros frutales fiocco 230 g",
    "packagePriceCOP": 4350,
    "packageLabel": "230 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/aros-frutales-fiocco-230-g-12000394",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000394/aros-frutales-fiocco-230g-12000394-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000393",
    "sku": "12000393",
    "category": "pantry",
    "name": "Arroz achocolatado fiocco 320 g",
    "packagePriceCOP": 6490,
    "packageLabel": "320 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arroz-achocolatado-fiocco-320-g-12000393",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000393/arroz-achocolatado-fiocco-320g-12000393-01.png",
    "linkedIngredientIds": [
      "ing-arroz"
    ]
  },
  {
    "id": "d1-12001662",
    "sku": "12001662",
    "category": "pantry",
    "name": "Barras de cereal fit graan 138 g",
    "packagePriceCOP": 5400,
    "packageLabel": "138 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/barras-de-cereal-fit-graan-138-g-12001662",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001662/barras-de-cereal-fit-graan-138-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006227",
    "sku": "12006227",
    "category": "pantry",
    "name": "Cereal choco krispis 180g",
    "packagePriceCOP": 7600,
    "packageLabel": "180 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cereal-choco-krispis-180g-12006227",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006227/cereal-choco-krispis-180g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002957",
    "sku": "12002957",
    "category": "pantry",
    "name": "Cereal flips chocolate 400 g",
    "packagePriceCOP": 13800,
    "packageLabel": "400 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cereal-flips-chocolate-400-g-12002957",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002957/cereal-flips-chocolate-400-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006225",
    "sku": "12006225",
    "category": "pantry",
    "name": "Cereal froot loops 135g",
    "packagePriceCOP": 7150,
    "packageLabel": "135 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cereal-froot-loops-135g-12006225",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tienda",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006226",
    "sku": "12006226",
    "category": "pantry",
    "name": "Cereal zucaritas 180g",
    "packagePriceCOP": 7600,
    "packageLabel": "180 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/cereal-zucaritas-180g-12006226",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006226/cereal-zucaritas-180g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12001666",
    "sku": "12001666",
    "category": "pantry",
    "name": "Granola coco y pasas fit graan 350 g",
    "packagePriceCOP": 4990,
    "packageLabel": "350 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/granola-coco-y-pasas-fit-graan-350-g-12001666",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001666/granola-coco-y-cereales-harinas-y-premezclas-12001666-1.png",
    "linkedIngredientIds": [
      "ing-granola"
    ]
  },
  {
    "id": "d1-12001107",
    "sku": "12001107",
    "category": "bakery",
    "name": "Achiras del huila 120 g",
    "packagePriceCOP": 7850,
    "packageLabel": "120 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/achiras-del-huila-120-g-12001107",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12001107/achiras-del-huila-120-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12005557",
    "sku": "12005557",
    "category": "bakery",
    "name": "Melito relleno horneaditos 37 grs",
    "packagePriceCOP": 1490,
    "packageLabel": "37 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/melito-relleno-horneaditos-37-grs-12005557",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005557/chocoponque-relleno-horneaditos-37-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000410",
    "sku": "12000410",
    "category": "bakery",
    "name": "Corazones horneaditos 20 und - 210 g",
    "packagePriceCOP": 4990,
    "packageLabel": "210 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/corazones-horneaditos-20-und-210-g-12000410",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000410/corazones-hojaldrados-horneaditos-panaderia-12000410-1.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12002951",
    "sku": "12002951",
    "category": "bakery",
    "name": "Gansito ramo 6 unidades 222 g",
    "packagePriceCOP": 11500,
    "packageLabel": "222 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/gansito-ramo-6-unidades-222-g-12002951",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12002951/gansito-ramo-6-unidades-222-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12005300",
    "sku": "12005300",
    "category": "bakery",
    "name": "Lonchera submarinos surtidos 204 g",
    "packagePriceCOP": 8700,
    "packageLabel": "204 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/lonchera-submarinos-surtidos-204-g-12005300",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12005300/lonchera-submarinos-surtidos-204-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12003419",
    "sku": "12003419",
    "category": "bakery",
    "name": "Miga de pan backerei 250 g",
    "packagePriceCOP": 1490,
    "packageLabel": "250 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/miga-de-pan-backerei-250-g-12003419",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12003419/miga-de-pan-backerei-250-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000180",
    "sku": "12000180",
    "category": "bakery",
    "name": "Mini choco tajada horneaditos 180 g",
    "packagePriceCOP": 5450,
    "packageLabel": "180 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/mini-choco-tajada-horneaditos-180-g-12000180",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000180/mini-choco-tajada-horneaditos-180-g-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12000046",
    "sku": "12000046",
    "category": "bakery",
    "name": "Mini croissant horneaditos 340 grs",
    "packagePriceCOP": 3900,
    "packageLabel": "340 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/mini-croissant-horneaditos-340-grs-12000046",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000046/mini-croissant-horneaditos-340-grs-01.png",
    "linkedIngredientIds": []
  },
  {
    "id": "d1-12006921",
    "sku": "12006921",
    "category": "bakery",
    "name": "Arepa minitela blanca masmai 10un 600g",
    "packagePriceCOP": 1950,
    "packageLabel": "600 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arepa-minitela-blanca-masmai-10un-600g-12006921",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006921/arepa-minitela-blanca-masmai-10un-600g-01.png",
    "linkedIngredientIds": [
      "ing-arepa"
    ]
  },
  {
    "id": "d1-12006922",
    "sku": "12006922",
    "category": "bakery",
    "name": "Arepa amarilla 5 und masma\u00ed 500g",
    "packagePriceCOP": 1850,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arepa-amarilla-5-und-masmai-500g-12006922",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006922/arepa-amarilla-5-und-masmai-500g-01.png",
    "linkedIngredientIds": [
      "ing-arepa"
    ]
  },
  {
    "id": "d1-12006920",
    "sku": "12006920",
    "category": "bakery",
    "name": "Arepa blanca 5 und masma\u00ed 500g",
    "packagePriceCOP": 1850,
    "packageLabel": "500 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arepa-blanca-5-und-masmai-500g-12006920",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006920/arepa-blanca-5und-masmai-500g-12006920-01.png",
    "linkedIngredientIds": [
      "ing-arepa"
    ]
  },
  {
    "id": "d1-12000024",
    "sku": "12000024",
    "category": "bakery",
    "name": "Arepa de ch\u00f3colo 5 und masma\u00ed 400 grs",
    "packagePriceCOP": 2990,
    "packageLabel": "400 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arepa-de-chocolo-5-und-masmai-400-grs-12000024",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000024/arepa-chocolo-arepas-12000024-1.png",
    "linkedIngredientIds": [
      "ing-arepa"
    ]
  },
  {
    "id": "d1-12000030",
    "sku": "12000030",
    "category": "bakery",
    "name": "Arepa rellena de queso masmai 400 gr",
    "packagePriceCOP": 4450,
    "packageLabel": "400 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arepa-rellena-de-queso-masmai-400-gr-12000030",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12000030/arepa-rellena-de-queso-masmai-400-gr-01.png",
    "linkedIngredientIds": [
      "ing-arepa",
      "ing-queso"
    ]
  },
  {
    "id": "d1-12006354",
    "sku": "12006354",
    "category": "bakery",
    "name": "Arepa de ma\u00edz integral multigranos 400 g",
    "packagePriceCOP": 3750,
    "packageLabel": "400 g",
    "sourceUrl": "https://domicilios.tiendasd1.com/p/arepa-de-maiz-integral-multigranos-400-g-12006354",
    "sourceImageUrl": "https://stockimages.tiendasd1.com/stockimages.tiendasd1.com/kobastockimages/IMAGENES/12006354/arepa-de-maiz-integral-multigranos-400-g-01.png",
    "linkedIngredientIds": [
      "ing-arepa"
    ]
  }
]
