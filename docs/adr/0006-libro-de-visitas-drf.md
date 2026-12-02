# ADR-0006 · Libro de visitas con DRF y moderación previa

- **Estado:** aceptada
- **Fecha:** 2026-09

## Contexto

El libro de visitas permite que cada visitante deje una bolita de color con su nombre y un mensaje, que se suma a la escena (`scene/VisitorBeads.tsx`). Cualquier formulario público atrae spam y contenido ofensivo, y la web no debe romperse si el backend no está disponible.

## Decisión

- Backend con **Django REST Framework** (API `GET/POST /api/visits/`) en un servicio aparte, que **no forma parte de este repositorio**.
- **Moderación previa**: las visitas nuevas se guardan como pendientes y solo se publican cuando se aprueban. Quien la envía ve su bolita al instante (marcada como pendiente) gracias a `localStorage` (`src/lib/guestbookApi.ts`).
- **Cloudflare Turnstile** como captcha (`VITE_TURNSTILE_SITE_KEY`), con validación en el servidor.
- **Modo demo**: si `VITE_API_URL` está vacía, el libro de visitas funciona sin backend, con bolitas decorativas, y las del visitante se guardan solo en su navegador.

## Consecuencias

- ✅ Nada ofensivo llega a la web sin revisión.
- ✅ El frontend se puede desplegar y probar sin backend (modo demo).
- ✅ El contrato es pequeño: el cliente solo depende de `fetchVisits` y `createVisit`.
- ⚠️ Las visitas aprobadas tardan en aparecer.
- ⚠️ Hay que mantener y alojar un segundo servicio (Django + PostgreSQL) y configurar CORS para el dominio de la web.
