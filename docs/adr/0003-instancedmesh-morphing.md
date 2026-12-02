# ADR-0003 · Partículas con InstancedMesh y morphing en shader

- **Estado:** aceptada
- **Fecha:** 2026-09

## Contexto

La escena muestra miles de bolitas de arcilla (6.000 en calidad alta) que se transforman de una forma a otra al hacer scroll. Hacerlo con un `Mesh` por bolita supondría miles de draw calls, y mover sus posiciones en JavaScript en cada frame saturaría la CPU, sobre todo en el móvil.

## Decisión

- Todas las bolitas son **instancias de una única esfera low-poly** dibujada con `InstancedMesh`: **una sola draw call**.
- El material es un `MeshPhysicalMaterial` (rugosidad alta y sheen, para el aspecto de arcilla) **extendido con `onBeforeCompile`** (`scene/clayMaterial.ts`, `shaders/clayMorph.glsl`). El morphing se inyecta en el vertex shader sin reescribir la iluminación, las sombras ni el resto del pipeline de three.js.
- Las posiciones de todas las formas viven en una **textura de datos** en la GPU (ver [ADR-0004](0004-formas-precalculadas.md)). Cada instancia lee con `texelFetch`, según su índice, su posición en la forma de origen y en la de destino. La CPU solo actualiza unos pocos _uniforms_ por frame: forma de origen, forma de destino y progreso.
- Cada bolita tiene un retraso propio (en parte aleatorio y en parte según su altura) y una curva de muelle: por eso las formas se construyen de abajo arriba y con rebote.
- Para el laboratorio, con hasta 50.000 bolitas, existe una variante con `Points` (`ClayPoints.tsx`) para comparar el rendimiento.

## Consecuencias

- ✅ El coste por frame en CPU casi no depende del número de bolitas; el límite pasa a ser la GPU (fill rate y vértices).
- ✅ Se mantiene la iluminación física de three.js (luces, sombras y oclusión ambiental con N8AO).
- ⚠️ `onBeforeCompile` depende de los _chunks_ internos de los shaders de three.js: actualizar three puede obligar a ajustar los reemplazos.
- ⚠️ Hace falta WebGL2 (`texelFetch`); de ahí el fallback de [ADR-0002](0002-html-primero.md).
