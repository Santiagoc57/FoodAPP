from __future__ import annotations

import json
import re
from collections import OrderedDict
from datetime import date
from pathlib import Path
from typing import Iterable
from urllib.parse import quote
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_PATH = ROOT / 'src/lib/data/d1-store-catalog.generated.ts'
CAPTURED_AT = date.today().isoformat()

CATEGORY_PAGES: list[tuple[str, int, str]] = [
    ('produce', 18, 'alimentos%20y%20despensa/verduras%20y%20frutas/ALIMENTOS%20Y%20DESPENSA/VERDURAS%20Y%20FRUTAS'),
    ('proteins', 8, 'congelados/pollo/CONGELADOS/POLLO'),
    ('proteins', 10, 'alimentos%20y%20despensa/carnes%20frias/ALIMENTOS%20Y%20DESPENSA/CARNES%20FRIAS'),
    ('proteins', 6, 'alimentos%20y%20despensa/carnes%20frescas/ALIMENTOS%20Y%20DESPENSA/CARNES%20FRESCAS'),
    ('proteins', 4, 'alimentos%20y%20despensa/huevos/ALIMENTOS%20Y%20DESPENSA/HUEVOS'),
    ('proteins', 8, 'alimentos%20y%20despensa/enlatados%20y%20envasados/ALIMENTOS%20Y%20DESPENSA/ENLATADOS%20Y%20ENVASADOS'),
    ('dairy', 8, 'lacteos/leches/L\u00c1CTEOS/LECHES'),
    ('dairy', 8, 'lacteos/quesos/L\u00c1CTEOS/QUESOS'),
    ('dairy', 8, 'lacteos/yogures/L\u00c1CTEOS/YOGURES'),
    ('drinks', 6, 'bebidas/aguas/BEBIDAS/AGUAS'),
    ('drinks', 8, 'bebidas/gaseosas%20isotonicas%20y%20energizantes/BEBIDAS/GASEOSAS,%20ISOT\u00d3NICAS%20Y%20ENERGIZANTES'),
    ('drinks', 6, 'bebidas/jugos%20refrescos%20y%20nectares/BEBIDAS/JUGOS,%20REFRESCOS%20Y%20NECTARES'),
    ('drinks', 6, 'bebidas/infusiones%20te%20cafes%20y%20chocolates/BEBIDAS/INFUSIONES,%20T\u00c9,%20CAF\u00c9S%20Y%20CHOCOLATES'),
    ('pantry', 10, 'alimentos%20y%20despensa/granos%20azucar%20y%20panela/ALIMENTOS%20Y%20DESPENSA/GRANOS,%20AZ\u00daCAR%20Y%20PANELA'),
    ('pantry', 8, 'alimentos%20y%20despensa/pasta/ALIMENTOS%20Y%20DESPENSA/PASTA'),
    ('pantry', 8, 'alimentos%20y%20despensa/cereales/ALIMENTOS%20Y%20DESPENSA/CEREALES'),
    ('bakery', 8, 'alimentos%20y%20despensa/panaderia%20y%20reposteria/ALIMENTOS%20Y%20DESPENSA/PANADER\u00cdA%20Y%20REPOSTER\u00cdA'),
    ('bakery', 6, 'alimentos%20y%20despensa/arepas/ALIMENTOS%20Y%20DESPENSA/AREPAS'),
]

MAPPING_RULES: list[tuple[list[str], list[str]]] = [
    (['huevo'], ['ing-huevo']),
    (['pan tajado', 'pan de molde', 'sandwich'], ['ing-pan-tajado']),
    (['arepa'], ['ing-arepa']),
    (['queso'], ['ing-queso']),
    (['yogur', 'yogurt'], ['ing-yogur']),
    (['leche'], ['ing-leche']),
    (['granola'], ['ing-granola']),
    (['salchicha'], ['ing-salchicha']),
    (['papa'], ['ing-papa']),
    (['banano'], ['ing-banano']),
    (['cebolla'], ['ing-cebolla']),
    (['tomate'], ['ing-tomate']),
    (['arroz'], ['ing-arroz']),
    (['avena'], ['ing-avena']),
    (
        ['spaguetti', 'spaghetti', 'fusilli', 'fettuccine', 'penne', 'concha', 'fideo', 'cabello de angel', 'pasta', 'lasagna', 'macarron', 'macarr\u00f3n'],
        ['ing-pasta'],
    ),
    (['pollo', 'pechuga', 'alitas', 'muslos', 'entremuslo', 'pierna'], ['ing-pollo']),
    (['atun', 'at\u00fan'], ['ing-atun']),
    (['jamon', 'jam\u00f3n'], ['ing-jamon']),
]


def normalize_html(html: str) -> str:
    return (
        html.replace('\\"])</script><script>self.__next_f.push([1,\\"', '')
        .replace('\\\\\\"', '\\"')
        .replace('\\"', '"')
    )


def parse_page(url: str) -> list[dict[str, str | int]]:
    request = Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urlopen(request, timeout=30) as response:
        html = response.read().decode('utf-8', 'ignore')

    clean = normalize_html(html)
    product_pattern = re.compile(
        r'([0-9a-f]+):\{"name":"([^"]+)","price":(\d+),"photosUrl":"\$([0-9a-f]+)","unit":"([^"]*)","subUnit":"([^"]*)","subQty":([^,]+),.*?"sku":"(\d+)",.*?"slug":"([^"]+)"',
        re.S,
    )
    photo_pattern = re.compile(r'([0-9a-f]+):\[(.*?)\]', re.S)

    photos_by_ref = {ref: body for ref, body in photo_pattern.findall(clean)}
    products: list[dict[str, str | int]] = []
    seen_skus: set[str] = set()

    for _, name, price, photo_ref, _, sub_unit, sub_qty, sku, slug in product_pattern.findall(clean):
        if sku in seen_skus:
            continue

        seen_skus.add(sku)
        image_matches = re.findall(r'https://[^"\\]+', photos_by_ref.get(photo_ref, ''))

        products.append({
            'sku': sku,
            'name': name,
            'price': int(price),
            'slug': slug,
            'subQty': sub_qty,
            'subUnit': sub_unit,
            'image': image_matches[0] if image_matches else '',
        })

    return products


def to_display_name(name: str) -> str:
    lowered = name.lower().strip()
    return lowered[:1].upper() + lowered[1:] if lowered else name


def format_package_label(quantity: str, unit: str) -> str:
    clean_quantity = quantity.strip().replace('.0', '')
    clean_unit = unit.strip().lower()

    if clean_unit:
        return f'{clean_quantity} {clean_unit}'

    return f'{clean_quantity} und'


def map_ingredient_ids(name: str, slug: str) -> list[str]:
    text = f'{name} {slug}'.lower()
    linked: list[str] = []

    for needles, ingredient_ids in MAPPING_RULES:
        if any(needle in text for needle in needles):
            for ingredient_id in ingredient_ids:
                if ingredient_id not in linked:
                    linked.append(ingredient_id)

    return linked


def iter_catalog_items() -> Iterable[dict[str, object]]:
    seen_global_skus: set[str] = set()

    for category, limit, slug in CATEGORY_PAGES:
        url = 'https://domicilios.tiendasd1.com/ca/' + quote(slug, safe='/%')
        page_products = parse_page(url)
        taken = 0

        for product in page_products:
            sku = product['sku']

            if not isinstance(sku, str) or sku in seen_global_skus:
                continue

            seen_global_skus.add(sku)
            taken += 1

            quantity = str(product['subQty'])
            unit = str(product['subUnit'])
            product_slug = str(product['slug'])
            raw_name = str(product['name'])

            yield {
                'id': f'd1-{sku}',
                'sku': sku,
                'category': category,
                'name': to_display_name(raw_name),
                'packagePriceCOP': int(product['price']),
                'packageLabel': format_package_label(quantity, unit),
                'sourceUrl': f'https://domicilios.tiendasd1.com/p/{product_slug}',
                'sourceImageUrl': str(product['image']),
                'linkedIngredientIds': map_ingredient_ids(raw_name, product_slug),
            }

            if taken >= limit:
                break


def write_output(items: list[dict[str, object]]) -> None:
    payload = json.dumps(items, indent=2, ensure_ascii=True)
    output = (
        "export type D1StoreCategory = 'produce' | 'proteins' | 'dairy' | 'drinks' | 'pantry' | 'bakery'\n\n"
        "export interface D1StoreCatalogItem {\n"
        "  id: string\n"
        "  sku: string\n"
        "  category: D1StoreCategory\n"
        "  name: string\n"
        "  packagePriceCOP: number\n"
        "  packageLabel: string\n"
        "  sourceUrl: string\n"
        "  sourceImageUrl: string\n"
        "  linkedIngredientIds: string[]\n"
        "}\n\n"
        f"export const D1_STORE_CATALOG_CAPTURED_AT = '{CAPTURED_AT}'\n\n"
        f"export const D1_STORE_CATALOG: D1StoreCatalogItem[] = {payload}\n"
    )
    OUTPUT_PATH.write_text(output)


def main() -> None:
    items = list(iter_catalog_items())
    deduped = list(OrderedDict((item['id'], item) for item in items).values())
    write_output(deduped)
    print(f'Wrote {len(deduped)} products to {OUTPUT_PATH.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
