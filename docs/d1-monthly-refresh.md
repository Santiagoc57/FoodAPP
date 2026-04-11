# Refresh mensual de D1

Este proyecto usa D1 en 2 capas distintas:

1. Catalogo amplio para explorar productos en `Carrito inteligente`.
Archivo generado: `src/lib/data/d1-store-catalog.generated.ts`

2. Referencias mensuales normalizadas para calcular precio por unidad util.
Archivo manual: `src/lib/pricing.ts`

## Comando rapido

```bash
npm run d1:refresh-catalog
```

Ese comando:
- entra a categorias publicas de D1
- extrae productos, precio de paquete, imagen y URL
- regenera `src/lib/data/d1-store-catalog.generated.ts`
- deja la fecha del snapshot en `D1_STORE_CATALOG_CAPTURED_AT`

## Fuentes publicas usadas

El script vive en `scripts/refresh_d1_store_catalog.py` y recorre estas familias:

- `Frutas y vegetales`
- `Proteinas`
  - pollo
  - carnes frias
  - carnes frescas
  - huevos
  - enlatados y envasados
- `Lacteos`
  - leches
  - quesos
  - yogures
- `Bebidas`
  - aguas
  - gaseosas, isotonicas y energizantes
  - jugos, refrescos y nectares
  - infusiones, te, cafes y chocolates
- `Despensa`
  - granos, azucar y panela
  - pasta
  - cereales
- `Panaderia`
  - panaderia y reposteria
  - arepas

## Flujo recomendado cada mes

1. Corre `npm run d1:refresh-catalog`.
2. Revisa el diff de `src/lib/data/d1-store-catalog.generated.ts`.
3. Abre `src/lib/pricing.ts` y valida si hay que refrescar los productos clave de referencia mensual.
4. Corre `npm run lint`.
5. Si cambiaste calculos o referencias sensibles, corre tambien `npm run build`.

## Cuando tambien tocar `pricing.ts`

El catalogo amplio sirve para:
- buscar productos
- mostrar imagenes
- navegar por pasillos
- armar canasta tipo tienda

Pero el calculo de precio util por ingrediente sale de `D1_MONTHLY_REFERENCES` en `src/lib/pricing.ts`.

Conviene revisar esa tabla cuando cambien:
- huevo
- pan tajado
- arepa
- queso
- yogur
- arroz
- avena
- pasta
- pollo
- atun
- jamon
- leche
- frutas o vegetales base que uses mucho en recetas

## Como funciona el match con ingredientes de la app

El script aplica reglas simples en `MAPPING_RULES` para conectar productos de D1 con ingredientes internos.

Ejemplos:
- `huevo` -> `ing-huevo`
- `pan tajado` -> `ing-pan-tajado`
- `spaguetti`, `penne`, `fusilli` -> `ing-pasta`

Si agregas una familia nueva y no aparece conectada a recetas, primero revisa `MAPPING_RULES`.

## Regla practica

- Si quieres mas variedad visual en tienda: refresca o amplia el catalogo generado.
- Si quieres que el total estimado y el precio por ingrediente sigan bien: revisa `pricing.ts`.
