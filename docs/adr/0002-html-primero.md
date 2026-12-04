# ADR-0002 · HTML primero, 3D como capa decorativa

- **Estado:** aceptada
- **Fecha:** 2026-09

## Contexto

Un portfolio con una escena 3D llamativa corre el riesgo de que el contenido (experiencia, proyectos, contacto) dependa de WebGL: así no se indexa bien, no funciona con lectores de pantalla y falla en dispositivos sin GPU o con WebGL desactivado. Además, quien lo visita suele ser un recruiter con prisa, a menudo desde el móvil.

## Decisión

- Todo el contenido es **HTML semántico** renderizado por React (`<main>`, `<section>`, encabezados, enlaces reales).
- El `<canvas>` de Three.js va detrás y es **puramente decorativo**: las formas acompañan a la lectura, pero no transmiten información que no esté en el texto (cada forma tiene además una descripción accesible en `content.shapes`).
- La escena se carga con `React.lazy` solo si `supportsWebGL2()` es verdadero (`src/lib/webgl.ts`). Si no, se muestra `StaticBackdrop`.
- Se respeta `prefers-reduced-motion`: sin scroll suavizado (Lenis) y con cambios de forma instantáneos (`snapMorph` en `scene/director.ts`). La animación también se puede pausar desde la cabecera.

## Consecuencias

- ✅ La web se puede usar y leer sin WebGL y con tecnologías de apoyo.
- ✅ El primer pintado no espera a three.js ni a las formas: el HTML aparece primero y la escena se incorpora después.
- ✅ El SEO y las previsualizaciones (meta tags en `Seo.tsx`) no dependen del canvas.
- ⚠️ Hay que mantener sincronizados el texto y la forma que se ve (atributos `data-shape`).
- ℹ️ Desde el [ADR-0008](0008-canvas-transparente-y-capas.md), el canvas es transparente y algunas tarjetas pasan por detrás de él; el contenido sigue siendo HTML accesible.
