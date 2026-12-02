# ADR-0005 · Contenido tipado en TypeScript en lugar de MDX

- **Estado:** aceptada
- **Fecha:** 2026-09

## Contexto

La web es bilingüe (español e inglés) y el mismo contenido se reutiliza en la home, en el CV imprimible (`/cv`) y en los metadatos SEO. Las opciones eran MDX/Markdown, un CMS o librerías de i18n (i18next, react-intl).

## Decisión

- Todo el texto vive en **objetos TypeScript**: `src/content/es.ts` y `src/content/en.ts`, ambos tipados con la interfaz `Content` (`src/content/types.ts`).
- Los datos que no dependen del idioma (enlaces, stack, años, ids de secciones) están en `src/content/profile.ts`.
- El idioma va en la URL (`/es`, `/en`, `/es/cv`…) y el hook `useContent()` devuelve el diccionario correspondiente.
- Un test (`content.test.ts`) comprueba que **los dos idiomas tienen exactamente la misma estructura** y que cada forma tiene su descripción accesible.

## Consecuencias

- ✅ Si falta un texto en un idioma, **no compila**; si un array tiene una longitud distinta, falla el test.
- ✅ Autocompletado y refactors seguros al cambiar la estructura del contenido.
- ✅ Sin dependencias de i18n ni de un CMS.
- ⚠️ Editar textos obliga a tocar código y desplegar; para un portfolio personal es aceptable.
- ⚠️ Los dos idiomas se incluyen en el bundle (unos pocos KB).
