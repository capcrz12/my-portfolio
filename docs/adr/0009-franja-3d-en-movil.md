# ADR-0009 · Franja 3D fija y scroll por bloques en móvil

- **Estado:** aceptada
- **Fecha:** 2026-12

## Contexto

En móvil el canvas ocupaba toda la pantalla, igual que en escritorio, y el texto subía por encima de las bolitas. Para que se leyera, cada bloque llevaba una tarjeta de cristal, y aun así texto y escultura se solapaban (Principios, Stack, Proyectos). Cada bloque empezaba su texto a media pantalla, lo que dejaba tramos largos sin contenido, y el carril horizontal de Principios ([ADR-0008](0008-canvas-transparente-y-capas.md)) hacía que el scroll pareciera atascarse.

## Decisión

Por debajo de `md` (768 px):

- **Franja fija**: el canvas ocupa solo la parte de arriba (`--band`, 42svh), con el fondo de la sección (`--section-bg`, el mismo tono que se pinta en `<html>`) y un degradado debajo. Está por encima de `<main>` (`z-30`), así que el texto pasa por debajo y se desvanece: nunca pisa las bolitas. La escultura va centrada en la franja (`scene/placement.ts`).
- **Bloques de una pantalla que encajan**: cada `Step` empieza su texto justo bajo la franja y el scroll encaja en su borde (`scroll-snap-type: y mandatory`, solo en la portada). Un bloque más alto que la pantalla se recorre con normalidad antes de encajar el siguiente.
- **Anclas arriba**: el director coloca cada ancla donde el contenido llega a la franja (`measureAnchors(…, 'start', offset)`). Así cada deslizamiento termina con la forma completa, y un elemento dentro de un bloque alto (los puestos de Experiencia) cambia la forma al llegar a la franja.
- **Scroll nativo**: sin Lenis en móvil ni con puntero táctil.
- **Principios en vertical**, como con movimiento reducido.
- **Texto sin cajas**: `Card` solo pinta la tarjeta en escritorio, salvo `keepOnMobile` (tarjetas de proyecto y contacto).
- Sin WebGL, las bolitas decorativas de CSS van en la misma franja.

Escritorio no cambia.

## Consecuencias

- ✅ El texto nunca se solapa con la escena y se lee sin cajas.
- ✅ Cada deslizamiento lleva a la siguiente forma ya formada.
- ⚠️ La escultura es más pequeña que antes en móvil: comparte la pantalla con el texto en lugar de quedar detrás.
- ⚠️ El alto de la franja se define una sola vez (`--band` en `styles.css`), pero el margen de 2rem entre la franja y el texto está tanto en `Step` como en `HomeScene`: si cambia, hay que cambiarlo en los dos.
