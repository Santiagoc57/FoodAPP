# Nevera Fácil 🫕

<p align="center"><sub><a href="../README.md">🇺🇸 English</a> · <strong>🇪🇸 Español</strong></sub></p>

> Marca lo que tienes y te decimos qué puedes cocinar.

App web que recomienda recetas según lo que tienes en tu nevera, lo que priorizas, y lo que te falta poco para completar.

<p align="center">
  <img src="screenshots/home.png" width="190" alt="Inicio">
  <img src="screenshots/ingredientes.png" width="190" alt="Solo tengo…">
  <img src="screenshots/resultados.png" width="190" alt="Resultados">
  <img src="screenshots/receta.png" width="190" alt="Receta">
  <img src="screenshots/compra.png" width="190" alt="Compra mínima">
</p>
<p align="center"><sub>Capturas con los datos de ejemplo (15 recetas colombianas).</sub></p>

## Stack

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Componentes:** shadcn/ui
- **Testing:** Vitest
- **Base de datos:** Supabase Postgres (pendiente — actualmente usa datos mock)
- **Deploy:** Vercel

## Cómo correrlo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Correr tests
npm test

# Build de producción
npm run build
```

El servidor corre en `http://localhost:3000`.

## Estructura de carpetas

```
src/
├── app/                         # Pantallas (Next.js App Router)
│   ├── page.tsx                 # Home
│   ├── ingredientes/page.tsx    # Selector "Solo tengo…"
│   ├── resultados/page.tsx      # Resultados con tarjetas
│   ├── receta/[slug]/page.tsx   # Detalle de receta
│   └── compra-minima/page.tsx   # Lista de compra mínima
├── components/
│   └── recipe/RecipeCard.tsx    # Tarjeta de receta reutilizable
├── lib/
│   ├── data/                    # Datos mock (seed)
│   │   ├── seed-ingredients.ts  # 27 ingredientes (20 + 7 pantry)
│   │   └── seed-recipes.ts      # 15 recetas colombianas
│   ├── engines/                 # Lógica de negocio
│   │   ├── matching.ts          # Motor de matching y scoring
│   │   ├── cost.ts              # Cálculo de costos
│   │   └── nutrition.ts         # Cálculo nutricional
│   └── utils/                   # Utilidades
│       ├── constants.ts         # Labels, colores, pesos
│       ├── format.ts            # Formateo de COP, calorías, etc
│       └── units.ts             # Conversión de unidades
└── types/                       # Tipos TypeScript
    ├── ingredient.ts
    ├── recipe.ts
    └── matching.ts
```

## Pantallas

1. **Home** — Selección de tipo de comida (desayuno/almuerzo/cena/snack) y prioridades (rápido/barato/saludable/llenador)
2. **Solo tengo…** — Selector de ingredientes con búsqueda y categorías
3. **Resultados** — Tarjetas agrupadas: "La puedes hacer ya", "Te falta poco", "Más rápidas", "Más baratas"
4. **Detalle de receta** — Nutrición, ingredientes, pasos, desglose de costo
5. **Compra mínima** — Lista de ingredientes faltantes que desbloquean más recetas

## Motor de matching

- Los ingredientes base (sal, aceite, azúcar, pimienta, mantequilla, margarina, agua) **no bloquean recetas** ni cuentan como faltantes
- "La puedes hacer ya" = todos los ingredientes principales presentes
- "Te falta poco" = faltan 1 o 2 ingredientes principales
- Score: `ingredientMatch*0.45 + priorityMatch*0.20 + cost*0.15 + time*0.10 + nutrition*0.10`

## Comandos

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm test` | Correr tests |
| `npm run lint` | Linting |

## Documentación

- [Decisiones técnicas](decisions.md)
- [Changelog](../CHANGELOG.md)
