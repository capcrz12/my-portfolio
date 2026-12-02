# ADR-0004 · Formas precalculadas y cuantizadas

- **Estado:** aceptada
- **Fecha:** 2026-09

## Contexto

Cada forma (iniciales, avión, satélite, logos de React, TypeScript, Three.js y Django…) es una nube de puntos sobre la superficie de una geometría. Muestrearla en el navegador obligaría a descargar las geometrías y las fuentes 3D y a hacer cálculos pesados durante el arranque.

## Decisión

- Las formas se generan **una sola vez en Node** con `MeshSurfaceSampler` (`tools/shape-baker/src/bake.mjs`, `npm run bake`), con una semilla fija para que el resultado sea reproducible.
- Formato binario propio (`apps/web/public/shapes/shapes.bin`): 19 formas × 6.000 puntos, con las posiciones **cuantizadas a Int16** (`QUANT = 8000`, precisión de ~1e-4) y un byte de índice de color por punto → **798 KB**. Los metadatos (nombres, paletas, tamaños) se generan como TypeScript tipado en `src/scene/shapes/generated.ts`.
- **El orden de los puntos es aleatorio**, así que cualquier prefijo es un submuestreo uniforme de la forma. En calidad media o baja se usan menos bolitas (4.000 o 1.800) sin regenerar nada.
- Hay una versión densa (`shapes-lab.bin`, 50.000 puntos, ~6,6 MB) que **solo descarga** la página `/how-its-built`.
- En el navegador (`scene/shapes/loadShapes.ts`), el fichero se descarga en _streaming_ (con progreso para el `LoaderChip`), se decodifica y se sube a la GPU como `DataTexture`.
- Vercel sirve `/shapes/*` con `Cache-Control: immutable` (`apps/web/vercel.json`).

## Consecuencias

- ✅ Arranque rápido y predecible: un único fichero binario que se puede cachear, sin geometrías ni fuentes 3D en el cliente.
- ✅ La calidad adaptativa sale gratis gracias al orden aleatorio.
- ⚠️ Cambiar una forma exige ejecutar `npm run bake` y commitear los `.bin` generados.
- ⚠️ Con caché `immutable` y un nombre de fichero fijo, si se regeneran las formas conviene versionar el nombre (por ejemplo, con un hash) para invalidar la caché de los navegadores.
