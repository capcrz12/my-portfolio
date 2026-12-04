# ADR-0008 · Canvas transparente y contenido por detrás de la escena

- **Estado:** aceptada
- **Fecha:** 2026-12

## Contexto

En la sección Principios, el scroll vertical desplaza las tarjetas en horizontal. Se quería que cada tarjeta entrase desde fuera de la pantalla y pasara **por detrás** de las bolitas. Hasta entonces el canvas pintaba un fondo opaco (`scene.background`) y todo `<main>` estaba por encima (`z-10`), así que nada podía quedar detrás de la escena.

## Decisión

- **Canvas transparente**: el color de fondo de cada sección se pinta en `<html>` (ya se hacía) y se quita `scene.background`. Visualmente no cambia nada.
- **`<main>` no tiene `z-index`**, para no crear un contexto de apilamiento. Las secciones siguen por encima del canvas (`fixed`, `z-0`) por el orden del DOM, y un elemento con `z-index` negativo puede quedar por debajo.
- Principios usa **dos capas fijas (sticky) superpuestas**, cada una en su propio contenedor `absolute inset-0` de toda la altura de la sección:
  - Delante: título, indicador de progreso y un hueco reservado para la tarjeta.
  - Detrás (`-z-10`): las tarjetas, colocadas sobre ese hueco. Ocupa todo el ancho de la pantalla y recorta lo que sale (`overflow: clip`) para no generar scroll horizontal.
- La posición del carril sale de los mismos marcadores `data-shape` que usa el director (`lib/rail.ts`), con la misma ventana de transición que el morphing.

## Consecuencias

- ✅ Las tarjetas cruzan la escena por detrás de la escultura, en sincronía con las formas.
- ⚠️ **No hay que añadir `z-index`, `transform`, `opacity` ni `filter` a `<main>` o a las secciones**: crearían un contexto de apilamiento y las tarjetas dejarían de quedar detrás del canvas.
- ⚠️ Un elemento `sticky` siempre crea su propio contexto de apilamiento, por eso hacen falta dos capas en lugar de una.
- ⚠️ Con `prefers-reduced-motion`, Principios vuelve al apilado vertical.
