# Modelo de familias de recetas

## Problema

Si el proyecto crece a 200 recetas o mas, una lista plana termina inflando variantes superficiales:

- `Arepa con queso`
- `Arepa con jamon`
- `Arepa con pollo`
- `Arepa con carne`

Eso da sensacion de catalogo grande, pero en realidad empeora:

- la calidad editorial
- la navegacion
- el matching
- el mantenimiento del seed

## Regla editorial

No crear una receta nueva cuando solo cambia un relleno o acompañante obvio.

En esos casos, usar una **familia de receta**:

- base comun
- slot variable
- mejoras sugeridas
- versiones realmente distintas solo si cambian tecnica o estructura

## Cuando sintetizar

Sintetizar como una sola familia cuando:

- la tecnica base es la misma
- el tiempo cambia poco
- el paso a paso es casi igual
- el usuario la percibe como la misma comida con otro relleno

Ejemplos:

- `Arepa con queso y una proteina`
- `Sanduche de proteina y queso`
- `Wrap de proteina y vegetal`
- `Bowl de arroz con proteina`
- `Fruta con lacteo y crocante`

## Cuando si separar

Crear receta aparte cuando cambia al menos una de estas:

- tecnica principal
- textura final
- formato de servido
- combinacion central
- esfuerzo o tiempo de manera clara

Ejemplos que si merecen ser distintas:

- `Migado de arepa`
- `Arepa pizza`
- `Arepa rellena dorada`
- `Huevos pericos`
- `Tortilla de papa`
- `Calentado de arroz y frijoles`

## Modelo recomendado para este proyecto

Cada receta puede tener:

- `familyId`: identificador comun
- `familyLabel`: nombre editorial de la familia
- `variationLabel`: subtipo puntual si hace falta
- `upgradeTips`: 1 mejora rendidora + 1 mejora nutritiva

## Ejemplos de familias buenas

### Arepa base

- nombre editorial: `Arepa con queso y algo mas`
- base: arepa, queso
- slot variable: huevo, jamon, pollo, carne, aguacate
- mejoras: tomate, cebolla, hogao, mayonesa, mostaza

Publicar como recetas separadas solo:

- `Migado de arepa`
- `Arepa pizza`
- `Arepa rellena y dorada`

### Sanduche base

- nombre editorial: `Sanduche con proteina y queso`
- base: pan tajado, queso
- slot variable: jamon, pollo, atun, huevo
- mejoras: tomate, lechuga, mostaza, mayonesa, aguacate

Publicar aparte solo:

- `Tostadas francesas`
- `Sanduche caliente a la plancha`

### Bowl de arroz base

- nombre editorial: `Arroz con una proteina`
- base: arroz
- slot variable: huevo, atun, pollo, carne, frijoles
- mejoras: tomate, cebolla, aguacate, platano

Publicar aparte solo:

- `Calentado`
- `Arroz con pollo`
- `Arroz frito rapido`

## Regla practica para sembrar el seed

Antes de agregar una receta nueva, preguntar:

1. Esto cambia de verdad la experiencia de cocinar o comer?
2. O solo estoy cambiando un relleno obvio?

Si solo cambia el relleno:

- no crear receta nueva
- agregar esa opcion como variacion editorial o como `upgradeTip`

## Regla automatica recomendada

Para no volver a inflar el seed, cada receta nueva deberia pasar esta validacion:

- si parece `arepa con ...`, `sanduche ...`, `cafe con ...`, `wrap ...` o `fruta con lacteo`, debe tener `familyId`
- si tiene `familyId`, debe tener tambien `familyLabel` y `variationLabel`
- toda receta publicada debe traer 2 `upgradeTips`: uno rendidor y uno nutritivo

Eso ya se puede verificar con tests locales en el seed activo.

## Opinion tecnica

Para este proyecto conviene mucho mas un catalogo de:

- 60 a 90 familias buenas

que un catalogo de:

- 200 recetas infladas por variantes superficiales

Porque el valor real esta en:

- resolver rapido con lo que hay
- mostrar opciones claras
- no cansar al usuario con duplicados disfrazados
