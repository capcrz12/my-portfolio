# ADR-0007 · Formas de texto generadas en el navegador

- **Estado:** aceptada
- **Fecha:** 2026-12

## Contexto

El enlace personalizado (`?para=Acme`) y «Tu nombre en arcilla» necesitan formar con bolitas un texto que no se conoce de antemano. El [ADR-0004](0004-formas-precalculadas.md) precalcula todas las formas en Node, así que no sirve aquí.

## Decisión

- La textura de formas reserva **huecos dinámicos** tras las 20 formas precalculadas: `company` (empresa) y `visitor` (nombre del visitante). Empiezan con las iniciales.
- `textToPoints()` (`scene/shapes/textShape.ts`) genera el texto con `TextGeometry` y la fuente Helvetiker y reparte las bolitas por área: el 80 % en la cara frontal y el 20 % en los laterales, ninguna en la trasera, que no se ve. Se carga con `import()` solo cuando hay texto: la fuente (`/fonts`) no forma parte del arranque.
- El tamaño de bolita se ajusta a cada texto (`textBeadScale()`): cuanto más largo, más pequeñas son las letras y más pequeñas las bolitas, para que el trazo no se convierta en un bulto.
- El texto se normaliza: mayúsculas, máximo 18 caracteres, hasta 2 líneas (a partir de 7 caracteres, si hay un espacio), y las letras con tilde o la ñ se sustituyen por su letra base porque la fuente no tiene esos glifos (`lib/clayText.ts`). Las letras usan tonos terracota y bolitas más pequeñas para que se lean.
- Un tercer **hueco auxiliar** (`SCRATCH_SLOT`) guarda lo que se veía antes de cambiar un texto. La escena hace un morphing temporal de ese hueco al nuevo texto (1,8 s), con el mismo shader que las transiciones de scroll. Así se ve cómo se remodela, en lugar de un salto.

## Consecuencias

- ✅ Cualquier texto se convierte en forma sin backend y sin regenerar `shapes.bin`.
- ✅ El coste solo lo paga quien usa la función (fuente y muestreo bajo demanda).
- ⚠️ El muestreo ocupa el hilo principal unos milisegundos cada vez que cambia el texto.
- ⚠️ La fuente limita los caracteres: los que no tienen glifo se sustituyen o se eliminan.
