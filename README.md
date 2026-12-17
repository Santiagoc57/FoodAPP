<h1 align="center">Nevera Fácil 🫕</h1>

<p align="center"><sub><strong>🇺🇸 English</strong> · <a href="docs/README.es.md">🇪🇸 Español</a></sub></p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white" alt="Tailwind 4">
  <img src="https://img.shields.io/badge/tests-Vitest-729b1b?logo=vitest&logoColor=white" alt="Vitest">
  <img src="https://img.shields.io/badge/deploy-Vercel-black?logo=vercel" alt="Vercel">
</p>

<p align="center"><strong>Tick what's in your fridge and see what you can cook right now, what you're one or two ingredients away from, and the smallest shopping list that unlocks the most recipes.</strong></p>

<p align="center">
  <img src="docs/screenshots/home.png" width="190" alt="Home">
  <img src="docs/screenshots/ingredientes.png" width="190" alt="Pick your ingredients">
  <img src="docs/screenshots/resultados.png" width="190" alt="Results">
  <img src="docs/screenshots/receta.png" width="190" alt="Recipe">
  <img src="docs/screenshots/compra.png" width="190" alt="Minimal shopping list">
</p>
<p align="center"><sub>Screenshots with the sample data (15 Colombian recipes). The interface is in Spanish.</sub></p>

## Features

| Screen | What it does |
| --- | --- |
| **Home** | Pick the meal (breakfast, lunch, dinner, snack) and what matters today: quick, cheap, healthy or filling. |
| **"I only have…"** | Tick your ingredients by category, with search. |
| **Results** | Recipe cards grouped as *Ready to cook*, *Almost there*, *Fastest* and *Cheapest*. |
| **Recipe** | Nutrition, ingredients, steps and a cost breakdown in Colombian pesos. |
| **Minimal shopping** | The missing ingredients that unlock the most recipes, with an estimated total. |

## How it works

```mermaid
flowchart LR
  pick["Meal + priorities<br/>+ ingredients you have"] --> match["Matching engine"]
  seed[("27 ingredients<br/>15 recipes")] --> match
  match --> score["Score =<br/>0.45 ingredients + 0.20 priorities<br/>+ 0.15 cost + 0.10 time + 0.10 nutrition"]
  score --> ready["Ready to cook<br/>(all main ingredients)"]
  score --> almost["Almost there<br/>(1–2 missing)"]
  almost --> shop["Minimal shopping list"]
  cost["Cost engine (COP)"] --> score
  nut["Nutrition engine<br/>kcal · protein · carbs · fat"] --> score
```

Pantry basics (salt, oil, sugar, pepper, butter, margarine, water) never block a recipe and never count as missing.

## Getting started

```bash
git clone https://github.com/Santiagoc57/FoodAPP.git
cd FoodAPP
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | development server |
| `npm run build` | production build |
| `npm test` | tests (Vitest) |
| `npm run lint` | linting |

The app runs on sample data today. A Supabase schema is ready in `supabase/schema.sql` for the next step.

## Project structure

```text
src/app/                 screens: home, ingredientes, resultados, receta/[slug], compra-minima
src/components/recipe/   RecipeCard
src/lib/data/            sample data: ingredients and recipes
src/lib/engines/         matching.ts, cost.ts, nutrition.ts
src/lib/utils/           labels, COP formatting, unit conversion
src/types/               Ingredient, Recipe, Matching
__tests__/               engine tests
```

## Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Vitest · Supabase Postgres (planned) · Vercel.

## Docs

- [Technical decisions](docs/decisions.md) (Spanish)
- [Changelog](CHANGELOG.md)
