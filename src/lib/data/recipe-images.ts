const LOCAL_RECIPE_IMAGE_SLUGS = new Set<string>([
  'arepa-con-aguacate',
  'arepa-con-huevo',
  'arepa-con-huevo-desayuno',
  'arepa-con-queso',
  'arepa-con-queso-cena',
  'arepa-con-queso-y-proteina-desayuno',
  'arepa-pequena-con-queso-snack',
  'arepa-pizza',
  'arroz-con-leche-rapido',
  'arroz-con-pollo',
  'avena-clasica-en-leche',
  'avena-con-banano',
  'avena-fria-con-fruta',
  'banano-con-mani-desayuno',
  'banano-con-mani-snack',
  'batido-de-banano-con-avena-desayuno',
  'batido-de-banano-y-avena',
  'cafe-con-pan',
  'cafe-con-pan-desayuno',
  'calentado-sencillo-de-arroz-y-huevo',
  'cereal-con-leche-snack',
  'cereal-con-leche-y-fruta',
  'chocolate-con-pan',
  'ensalada-de-atun-cena',
  'ensalada-de-atun-con-tomate-y-pepino',
  'frijoles-con-arroz',
  'granola-con-leche',
  'huevos-con-arepa',
  'huevos-con-pan',
  'huevos-pericos-con-pan-cena',
  'huevos-pericos-sencillos',
  'omelette-de-queso',
  'omelette-de-tomate-y-queso-cena',
  'pan-con-aguacate-y-huevo',
  'pan-con-queso',
  'pan-tostado-con-aguacate-y-huevo-cena',
  'papas-con-huevo',
  'pasta-con-pollo',
  'sandwich-de-huevo',
  'tostada-con-queso',
  'tostadas-francesas',
  'yogur-con-fruta-y-granola-snack',
  'yogur-granola',
])

const FOOD_PHOTO_IDS = [
  1038, 1037, 1036, 1035, 1034, 1033, 1032, 1031, 1030, 1029, 1028, 1027,
  1026, 1025, 1024, 1023, 1022, 1021, 1020, 1019, 1018, 1017, 1016, 1015,
  1014, 1013, 1012, 1011, 1010, 1009, 1008, 1007, 1006, 1005, 1004, 1003,
  1002, 1001, 1000, 999, 998, 997, 996, 995, 994, 993, 992, 991,
  990, 989, 988, 987, 986, 985, 984, 983, 982, 981, 980, 979,
  978, 977, 976, 975, 974, 973, 972, 971, 970, 969, 968, 967,
  966, 965, 964, 963, 962, 961, 960, 959, 958, 957, 956, 955,
  954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943,
  942, 941, 940, 939, 588, 587, 586, 585, 584, 583, 582, 581,
] as const

const EXTRA_STOCK_IMAGE_URLS = [
  'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1603046891726-36bfd957e0bf?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=400&fit=crop',
] as const

export function getRecipeImageUrl(slug: string, title: string, imageIndex: number): string {
  if (LOCAL_RECIPE_IMAGE_SLUGS.has(slug)) {
    return `/recipes/${slug}.webp`
  }

  const foodPhotoId = FOOD_PHOTO_IDS[imageIndex]

  if (foodPhotoId) {
    return `https://placeholdpicsum.dev/photo/id/${foodPhotoId}/600/400`
  }

  const extraImageUrl = EXTRA_STOCK_IMAGE_URLS[imageIndex - FOOD_PHOTO_IDS.length]
  if (extraImageUrl) return extraImageUrl

  return `https://placeholdpicsum.dev/photo/seed/${encodeURIComponent(`${slug}-${title}`)}/600/400`
}
