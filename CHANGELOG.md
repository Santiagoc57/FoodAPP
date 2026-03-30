# CHANGELOG

## 2026-03-29

### feat
- Se crearon 5 pantallas funcionales: Home, Selector de ingredientes, Resultados, Detalle de receta, Compra mínima.
- Se implementó el motor de matching de recetas con fórmula de scoring (5 factores).
- Se implementó el motor de cálculo de costos estimados en COP.
- Se implementó el motor de cálculo nutricional (kcal, proteína, carbos, grasa) con etiqueta de saciedad.
- Se crearon 27 ingredientes (20 principales + 7 base/pantry) con datos nutricionales y precios.
- Se crearon 15 recetas colombianas con ingredientes, instrucciones e imágenes.
- Se implementó la lógica de "La puedes hacer ya" vs "Te falta poco".
- Se implementó la lista de compra mínima con ingredientes que desbloquean más recetas.
- Se añadieron badges de prioridad: rápido, barato, saludable, llenador.

### chore
- Se creó la estructura base del proyecto con Next.js 15, TypeScript, Tailwind v4 y shadcn/ui.
- Se configuró Vitest para testing (17 tests pasando).
- Se corrigieron precios de ingredientes medidos en g/ml para que el costo por porción sea realista.

### docs
- Se creó README.md con instrucciones de instalación y estructura del proyecto.
- Se creó docs/decisions.md con las decisiones técnicas del MVP.
- Se creó .env.example con variables de entorno necesarias.

### test
- Se crearon tests para el motor de matching (8 tests): clasificación, filtro de pantry, tipo de comida, scoring, lista de compra.
- Se crearon tests para el motor de costos (4 tests): cálculo, porciones, desglose, edge cases.
- Se crearon tests para el motor nutricional (5 tests): calorías, porciones, saciedad, validación.
