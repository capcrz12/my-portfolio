# ADR-0010 · Pre-renderizado en el build e idioma por navegador

- **Estado:** aceptada
- **Fecha:** 2026-12

## Contexto

La web era un SPA puro: el HTML que servía Vercel tenía un `<div id="root"></div>` vacío y las mismas etiquetas `<title>` y Open Graph en todas las rutas. Los rastreadores que no ejecutan JavaScript (LinkedIn, WhatsApp, Slack y parte de Google) veían siempre la portada en español, sin texto. Además, la primera pintura esperaba a descargar y ejecutar todo el bundle: unos 2,2 s con red lenta.

La raíz `/` redirigía siempre a `/es`, aunque el navegador estuviera en inglés.

## Decisión

**Pre-renderizado en el build** (`scripts/prerender.mjs`), sin framework de SSR:

- Tras `vite build`, se compila `src/entry-server.tsx` para Node y se renderiza cada ruta (portada, CV, «Cómo está hecho» y casos de estudio, en los dos idiomas) con `react-dom/static` `prerender`, que espera a los `Suspense`. Usa las mismas rutas que el cliente (`src/routes.tsx`).
- React 19 coloca `<title>`, `<meta>` y `<link>` al principio del HTML; el script los mueve al `<head>`, sustituyendo el bloque por defecto de `index.html` (`<!-- seo:start -->…<!-- seo:end -->`), y escribe `dist/es/cv.html`, etc. Vercel los sirve sin extensión (`cleanUrls`).
- El cliente **no hidrata**: `createRoot` sustituye el HTML estático. Su primer render coincide con él, así que no hay salto visual. Las escenas 3D van dentro de `ClientOnly` y solo existen en el navegador.
- Cada página declara su título, descripción, URL canónica, `hreflang` e imagen Open Graph (`Seo`). Los casos de estudio usan su propia captura (`public/og/<id>.jpg`, 1200×630). Las URLs absolutas salen de `SITE_URL` (`https://carlosperezcruz.dev`).

**Idioma en la raíz**, en este orden:

1. La cookie `lang`, que se guarda al cambiar de idioma a mano (cabecera o terminal).
2. El primer idioma soportado de `Accept-Language`.
3. Español.

En producción lo decide Vercel con redirecciones (`vercel.json`), sin que llegue a cargarse la página. En desarrollo, o si se llega a `/` desde el propio SPA, lo hace `chooseLang`. Un test comprueba que la expresión regular de Vercel y `chooseLang` dan el mismo resultado con una lista de cabeceras reales.

## Consecuencias

- ✅ Cada URL tiene su título, descripción, imagen y texto en el HTML: las vistas previas al compartir un enlace son correctas.
- ✅ La primera pintura con red lenta baja de ~2,2 s a ~0,7 s.
- ✅ Sin servidor ni framework nuevo: sigue siendo un despliegue estático ([ADR-0006](0006-sin-backend.md)).
- ⚠️ Una página nueva necesita aparecer en `prerenderPaths()` para tener su HTML; si no, se sirve `index.html` como antes.
- ⚠️ Sin hidratación, React vuelve a crear el DOM al arrancar. Es más simple y evita errores de desajuste, a cambio de un pequeño trabajo extra.
- ⚠️ Las URLs absolutas dependen de `SITE_URL`: si cambia el dominio, hay que cambiarlo ahí.
- ⚠️ La expresión regular de `Accept-Language` no tiene en cuenta los pesos `q`: usa el orden de la cabecera, que es lo que envían los navegadores.
