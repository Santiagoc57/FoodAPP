# Decisiones técnicas

## 2026-03-29

### Se usará Next.js 15 con App Router como framework principal
**Motivo:**
- SSR nativo para SEO y performance
- API routes integradas
- Deploy directo en Vercel
- Soporte nativo de TypeScript y Tailwind v4

**Alternativas consideradas:**
- Vite + React: más rápido para SPA, pero sin SSR nativo
- Remix: buena opción pero ecosistema más pequeño

**Impacto:**
- Estructura de carpetas basada en `src/app`
- Rutas basadas en filesystem

---

### Se usará Supabase como base de datos
**Motivo:**
- Rápido para MVP
- Fácil integración con Next.js via `@supabase/ssr`
- Postgres real con Row Level Security
- Storage integrado para imágenes
- Permite escalar después

**Alternativas consideradas:**
- Firebase: vendor lock-in más fuerte, NoSQL
- PostgreSQL autogestionado: overhead de infra para un MVP
- PlanetScale: buena opción pero menos features integradas

**Impacto:**
- Simplifica autenticación y persistencia inicial
- Schema relacional SQL estándar

---

### MVP con datos mock, Supabase después
**Motivo:**
- Permite iterar rápido sin depender de configuración de DB
- Valida el flujo UX antes de invertir en infraestructura
- Los tipos TypeScript ya reflejan el schema final

**Impacto:**
- Primera versión funcional mucho más rápida
- Migración a Supabase es cambio de data layer, no de lógica

---

### shadcn/ui como sistema de componentes
**Motivo:**
- Componentes copiados, no dependencia
- Totalmente customizables con Tailwind
- Accesibles por defecto (Radix UI)
- No añade peso al bundle innecesariamente

**Alternativas consideradas:**
- Material UI: demasiado pesado para MVP
- Chakra UI: buen DX pero vendor lock-in de estilos
- Headless UI: requiere más trabajo de estilado

---

### Vitest para testing
**Motivo:**
- Nativo de ESM/TypeScript
- Rápido (Vite como bundler)
- API compatible con Jest
- Zero-config con el proyecto

**Alternativas consideradas:**
- Jest: más lento, requiere transformadores para TypeScript
