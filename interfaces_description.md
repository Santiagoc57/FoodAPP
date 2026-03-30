# Documentación de Interfaces - Nevera Fácil

A continuación se detalla la estructura, flujo y diseño de las pantallas (interfaces) de la aplicación **Nevera Fácil**. Este documento está optimizado para servir como "prompt" o contexto para herramientas de generación de código / UI (como Google Stitch, Google IDX, Lovable, v0, etc.).

## 🎨 Estilo Visual General (Design System)
* **Tema**: Claro (Light-theme), limpio y moderno. Inspirado en minimalismo gastronómico.
* **Layout**: Mobile-first (optimizado para pantallas de 390x800).
* **Tipografía**: Fuentes modernas sin remates con pesos tipográficos contrastantes (ExtraBold para títulos, Regular/Medium para textos secundarios).
* **Bordes y Sombras**: Uso extensivo de bordes redondeados (border-radius grandes como `24px` o `rounded-2xl`). Sombras suaves (`var(--shadow-sm)`) y sombras de acento coloreadas (`shadow-orange-500/30`).
* **Colores**:
  * Fondo general: Gris muy claro / Blanco (`bg-gray-50`, `bg-white`).
  * Acentos secundarios: Naranja/Ámbar/Rojo para destacar CTAs, iconos (fuego, reloj) y "pills".
  * Texto: Gris muy oscuro (`text-gray-900`) para legibilidad principal; gris atenuado (`text-gray-500`) para subtítulos.
* **Iconografía**: Uso intensivo de **Emojis** (🏠, 🥘, 📖, 🛒, ⏱️, 💰, 🔥, 🥩) como apoyo visual principal para mantener la interfaz amigable e intuitiva. Elementos flotantes como iconos redondos con un blur en el fondo (`backdrop-blur-md`).
* **Navegación Inferior (Bottom Nav)**: Fija en la base exceptuando en la vista de detalle. Íconos activos destacados y con etiquetas descriptivas cortas ("Inicio", "Cocinar", "Recetas", "Compra").

---

## 📱 Pantallas de la Aplicación (Flujo)

### 1. Pantalla de Inicio (Home) `[ / ]`
**Propósito**: Punto de partida donde el usuario define el tipo de comida y sus restricciones o prioridades antes de indicar qué ingredientes tiene.
* **Header**: Saludo ("Hola 👋") y título enorme en dos líneas: "¿Qué quieres \n cocinar hoy?" (con la segunda línea en el color de acento).
* **Sección "Tipo de comida"**: Grid de 2x2 botones interactivos para seleccionar el turno (Desayuno, Almuerzo, Cena, Snack). Al seleccionarse, cambian su fondo a un color de acento suave y el borde se resalta.
* **Sección "¿Qué priorizas?"**: Conjunto de 'chips' o píldoras (Rápido, Barato, Saludable, Llenador) con emojis integrados. Múltiple selección permitida.
* **Ilustración Central**: Un emoji de cacerola grande (🫕) y un texto sutil motivador ("Marca tus ingredientes y descubre recetas").
* **Botón Fijo (CTA)**: "Siguiente →" con diseño de botón primario grande (`w-full`, alineado abajo).

### 2. Tu Nevera (Selección de Ingredientes) `[ /ingredientes ]`
**Propósito**: Permite al usuario marcar qué ingredientes tiene en su casa (despensa).
* **Header**: Botón de retroceso circular minimalista y título "Tu nevera" con un subtítulo.
* **Barra de búsqueda**: Input estilizado con ícono de lupa (🔍) que permite filtrar ingredientes.
* **Resumen Flotante**: Contador ("X seleccionados") y botón textual "Limpiar todo".
* **Categorías de Ingredientes**: Múltiples secciones (🥩 Proteínas, 🌾 Granos, 🍎 Frutas, etc.) bajo subtítulos en mayúsculas pequeñas.
* **Grilla de Componentes**: Tarjetas rectangulares de ingredientes listadas a dos columnas (`grid-cols-2`). Al hacer tap, el cuadro a su lado se convierte en un check (`✓`) con fondo de acento brillante y el texto también se colorea.
* **CTA Flotante**: Fijo en el borde inferior por encima del BottomNav y difuminado con un degradado lineal (pasa de transparente a color de fondo). Dice "Descubrir recetas (X)" y cambia a "Elige ingredientes" desactivado si el contador es 0.

### 3. Pantalla de Resultados (Recetas sugeridas) `[ /resultados ]`
**Propósito**: Muestra qué platos se pueden preparar con (y sin) los ingredientes marcados.
* **Header**: Botón "Volver", y un título con contador ("X opciones para ti").
* **Estado Vacío ("Empty State")**: Aparece un emoji triste (😕) indicando "Sin resultados" e incitando a editar el carrito.
* **Sección "Listas para cocinar"**:
   * Encabezado "🙌 Listas para cocinar".
   * Lista vertical con tarjetas anchas ("Recipe Cards") que incluyen una imagen de la receta.
* **Sección "Te falta poco"**:
   * Encabezado "🛒 Te falta poco".
   * Lista vertical de tarjetas de recetas a las que les falta 1 o pocos ingredientes.
   * Debajo, **un botón CTA secundario grande**: "Ver lista de compra mínima" invitando a ver qué ingredientes se necesitan adquirir.

### 4. Vista Detalle de la Receta ("Slide-up / Sheet") `[ /receta/[slug] ]`
**Propósito**: Vista inmersiva para seguir instrucciones, sin distracciones de navegación externa.
* **Hero Image Superior**: La foto de la receta ocupa el **45% superior (45vh)** de la pantalla (`w-full h-[45vh] object-cover`).
* **Navegación Flotante**: Sobre la imagen, un botón de "← Atrás" redondo translucido (`backdrop-blur-md`) y un botón opuesto para guardar a favoritos (corazón rojo).
* **BottomSheet (Hoja deslizable)**: El contenedor inferior que se superpone a la imagen generando una sensación de cajón desde abajo (`shadow-sheet`).
   * Contiene una pequeña **píldora espaciadora ('handle')** gris en el borde superior indicando posibilidad de scroll o arrastre.
   * **Tags**: Píldoras para Categoría, Dificultad, etc.
   * **Título**: Título destacado y muy pesado (Extrabold).
   * **Descripción inteligente**: Texto gris indicando "Tienes todos los ingredientes" o "Te faltan X ingredientes".
   * **Iconos/Estadísticas clave (Row)**: Tiempo (⏱️ 40 min), Costo (💰), Calorías (🔥 200 kcal), centrados y divididos con bordes sutiles.
   * **Scroll horizontal dinámico de ingredientes**: Conjunto de cuadrados o círculos, uno por ingrediente. Muestran emojis (según categoría) y debajo, el nombre textual y la porción (Ej: "500 gr"). Si el ingrediente NO está en inventario, se ve gris/transparente opaco con una alerta `+` roja.
   * **Instrucciones**: Lista de pasos numerada con cuadros resaltados de color para el índice del número (Ej. cuadro naranja de 32x32px para "1").
   * **Botón Fijo CTA**: "Añadir al carrito 🛒" (si faltan items) o "Empezar a cocinar 👨‍🍳", anclado al scroll local y con mucha sombra.

### 5. Carrito - Compra Mínima `[ /compra-minima ]`
**Propósito**: Resumen dinámico del costo de ir a comprar los pocos ingredientes faltantes y lo que esto "desbloquearía".
* **Header**: Texto "Carrito - Compra mínima" y un emoji grande 🛒 en la esquina superior derecha.
* **Tarjeta de Resumen Impactante**: Bloque superior redondeado, simulando que tiene una luz brillante de fondo (con pseudo elementos `blur-2xl`). Contiene el "Costo estimado aprox", y una píldora extra brillante indicando: "✨ Desbloquea hasta X recetas".
* **Lista de Compra ("Lista inteligente")**:
   * Los ingredientes faltantes renderizados a modo de lista interactiva.
   * A la izquierda, el número de ítem con la foto o inicial/emoji y nombre; y coste unitario.
   * A la derecha, un cuadro que indica la cantidad de dicho ingrediente (Ej: `x1`) o texto remarcando "+X recetas" habilitadas si consigues este objeto.
* **CTA Principal**: Botón sólido que dice "Marcar como comprado".

---
## 💡 Detalles Adicionales para el Generador de UI

1. **Efectos de Transición**: Fuerte énfasis en la utilidad de las clases de animación como `animate-fade-in` y escalonamiento como `animate-fade-in-delay-1` para que los elementos entren secuencialmente agregando la sensación de "Premium App".
2. **Reutilización de Componentes**: Cada recuadro, "pill" o tag y formato de estadísticas que se repite, debería convertirse en un componente React re-utilizable (`<StatPill>`, `<RecipeCard>`, `<IngredientGridCard>`).
3. **Manejo del Estado ("Filtro Activo")**: Todos los parámetros de selección (`meal`, `priorities`, `ingredients`) se envían de forma aditiva por URL params o se mantienen por contexto.
