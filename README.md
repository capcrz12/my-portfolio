<div align="center">

# Carlos Pérez · Portfolio

**Miles de bolitas de arcilla que se transforman mientras haces scroll.**
Portfolio personal de un ingeniero de software full-stack, hecho con React, TypeScript y Three.js.

[**Ver la web**](https://carlosperezcruz.dev/es) · [CV](https://carlosperezcruz.dev/es/cv) · [Cómo está hecho](https://carlosperezcruz.dev/es/how-its-built) · [Decisiones técnicas](docs/adr)

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Three.js](https://img.shields.io/badge/Three.js-r186-000000?logo=threedotjs&logoColor=white)](https://threejs.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![CI](https://github.com/capcrz12/my-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/capcrz12/my-portfolio/actions/workflows/ci.yml)
[![Three.js Journey](https://img.shields.io/badge/Three.js_Journey-certificado-E07A5F?logo=threedotjs&logoColor=white)](https://threejs-journey.com/certificate/view/53367/threejs-journey)

</div>

![Vista previa del portfolio: el nombre Carlos Pérez junto a las iniciales C.P hechas de bolitas de arcilla](docs/preview.webp)

> **English summary:** personal portfolio built with React 19, TypeScript and React Three Fiber. Thousands of instanced clay beads morph between pre-baked shapes as you scroll, driven by a pure, tested “scene director” and a GPU vertex shader. All content is real, bilingual HTML (ES/EN); the 3D layer is decorative, adaptive and degrades gracefully without WebGL or with reduced motion.

---

## Características

- 🧱 **Escena de partículas de arcilla**: hasta 6.000 bolitas dibujadas con **una sola draw call** (`InstancedMesh`) que se transforman en 20 formas: iniciales, un avión, un satélite, logos, una medalla…
- 📜 **El scroll como línea de tiempo**: cada bloque de contenido declara su forma (`data-shape`) y un _director de escena_ (una función pura con tests) convierte la posición del scroll en «forma de origen → forma de destino + progreso».
- ⚡ **Morphing en la GPU**: las formas se suben como textura de datos y el vertex shader interpola cada bolita con su propio retraso y una curva de muelle.
- 📉 **Calidad adaptativa**: `PerformanceMonitor` baja el número de bolitas, la resolución y la oclusión ambiental si el dispositivo no llega a buenos FPS.
- ♿ **HTML primero**: todo el contenido es HTML semántico. Sin WebGL hay un fondo estático, se respeta `prefers-reduced-motion` y la animación se puede pausar.
- 🌍 **Bilingüe (ES/EN)** con contenido tipado: si falta un texto en un idioma, el proyecto no compila. La raíz abre el idioma del navegador y recuerda el que elijas.
- 🔎 **HTML pre-renderizado** en el build: cada página llega con su texto, título, descripción e imagen para compartir, aunque no se ejecute JavaScript.
- ✉️ **Formulario de contacto** que envía el mensaje directamente al correo con [Web3Forms](https://web3forms.com), sin backend propio.
- ⌨️ **Terminal** con `Ctrl/⌘+K` o `/`: `help`, `whoami`, `projects`, `cv`, `theme dark`, `time night`, `clay <texto>`… (y algún easter egg).
- 🔤 **Tu nombre en arcilla**: escribe un texto y las bolitas lo moldean; el enlace se puede compartir.
- 🏅 **Certificaciones** con su insignia y enlace de verificación, agrupadas por emisor (Claude Academy, Three.js Journey). Añadir una es poner su imagen y una entrada en `content/profile.ts`.
- 📄 **CV imprimible** en `/cv` («Descargar PDF» con estilos de impresión).
- 🔬 **Laboratorio** en `/how-its-built`: la escena en directo con controles, estadísticas de rendimiento y hasta 50.000 partículas.
- 🌅 **Luz según la hora**: la escena cambia de ambiente de mañana, tarde, atardecer y noche con la hora del visitante (se puede forzar con `?hora=noche` o `time night` en la terminal).
- 🌗 Tema claro/oscuro, sonido opcional y cursor personalizado.

## Enlace personalizado para candidaturas

Añade `?para=Empresa` (o `?for=Company` en inglés) a cualquier URL de la web:

```text
https://carlosperezcruz.dev/es?para=Acme
```

El hero saluda al equipo («Hola, equipo de Acme 👋»), las bolitas forman el nombre de la empresa y el título de la pestaña lo menciona. Se mantiene durante la visita aunque se cambie de idioma o de página; `?para=` vacío lo quita.

### Analítica

[Vercel Web Analytics](https://vercel.com/docs/analytics) (sin cookies) cuenta las visitas. Antes de enviar cada una, `src/lib/analytics.ts` quita los nombres que escriben los visitantes (`?nombre=`) y convierte `?para=Acme` en la ruta `/para/acme`, así que en el panel se ve qué empresas han abierto su enlace personalizado.

## Stack

| Área            | Tecnologías                                                            |
| --------------- | ---------------------------------------------------------------------- |
| UI              | React 19, TypeScript (strict), React Router 7, Tailwind CSS 4          |
| 3D              | Three.js, React Three Fiber, Drei, postprocessing (N8AO), shaders GLSL |
| Estado y scroll | Zustand, Lenis                                                         |
| Tooling         | Vite 8, ESLint, Prettier, Vitest, npm workspaces                       |
| Despliegue      | Vercel                                                                 |

## Arquitectura

```text
my-portfolio/
├── apps/web/                 # La web (Vite + React)
│   ├── public/shapes/        # Formas precalculadas (binarios generados por el baker)
│   └── src/
│       ├── pages/            # Rutas: home, /cv, /how-its-built, 404
│       ├── sections/         # Bloques de la home: Hero, About, Experience, Projects…
│       ├── components/       # Cabecera, navegación, SEO, cursor, iconos…
│       ├── content/          # Textos tipados en es.ts / en.ts + datos de perfil
│       ├── scene/            # Escena 3D: director, partículas, material, shaders
│       ├── store/            # Estado global (Zustand): tema, calidad, pausa…
│       └── lib/              # Utilidades: scroll, WebGL, audio
├── tools/shape-baker/        # Script de Node que muestrea las formas y genera los .bin
└── docs/adr/                 # Registro de decisiones de arquitectura
```

Cómo pasa el scroll a convertirse en una forma:

```mermaid
flowchart LR
  A[Scroll del usuario] --> B["Bloques HTML con data-shape"]
  B --> C["Director de escena<br/>resolveMorph()"]
  C -->|"from, to, t"| D[Uniforms del material]
  E[("shapes.bin<br/>DataTexture en la GPU")] --> F
  D --> F["Vertex shader<br/>texelFetch + muelle"]
  F --> G[InstancedMesh<br/>1 draw call]
```

### Cómo funciona la escena

1. **Precálculo** (`tools/shape-baker`): en Node, `MeshSurfaceSampler` reparte 6.000 puntos sobre cada forma, en orden aleatorio, y los guarda cuantizados a `Int16` en `shapes.bin` (840 KB). Como el orden es aleatorio, cualquier prefijo sirve como versión con menos bolitas para el móvil.
2. **Carga** (`scene/shapes/loadShapes.ts`): el binario se descarga en _streaming_ (con barra de progreso), se decodifica y se sube a la GPU como una `DataTexture`.
3. **Director** (`scene/director.ts`): mide dónde queda centrado cada bloque con `data-shape` y traduce el scroll actual en `{ from, to, t }`.
4. **Shader** (`scene/clayMaterial.ts` + `shaders/`): un `MeshPhysicalMaterial` extendido con `onBeforeCompile` lee las dos posiciones de cada bolita y las interpola; la iluminación de three.js se conserva intacta.

## Empezar en local

Requisitos: **Node 20 o superior**.

```bash
git clone https://github.com/capcrz12/my-portfolio.git
cd my-portfolio
npm install
npm run dev          # http://localhost:5173
```

Variable de entorno opcional (copia `apps/web/.env.example` a `apps/web/.env`):

| Variable             | Para qué sirve                                                                                  |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| `VITE_WEB3FORMS_KEY` | Otra clave de Web3Forms para el formulario de contacto. Vacía = la de `src/content/profile.ts`. |

### Scripts

| Comando             | Qué hace                                                           |
| ------------------- | ------------------------------------------------------------------ |
| `npm run dev`       | Servidor de desarrollo con recarga en caliente                     |
| `npm run build`     | Regenera las formas, compila la web y pre-renderiza cada página    |
| `npm run bake`      | Solo regenera `shapes.bin`, `shapes-lab.bin` y `generated.ts`      |
| `npm run typecheck` | Comprobación de tipos de TypeScript                                |
| `npm run lint`      | ESLint                                                             |
| `npm test`          | Tests unitarios con Vitest (director de escena, paleta, contenido) |
| `npm run e2e`       | Tests e2e con Playwright sobre el build (antes, `npm run build`)   |
| `npm run format`    | Formatea todo con Prettier                                         |

## Despliegue

La web se despliega en **Vercel** con cada push a `main`:

- **Root Directory:** `apps/web` · **Framework:** Vite · **Output:** `dist`
- `apps/web/vercel.json` sirve el HTML pre-renderizado sin extensión (`cleanUrls`), redirige `/` según el idioma, reescribe el resto de rutas del SPA a `index.html` y sirve `/shapes/*` con caché inmutable.
- Dominio: [carlosperezcruz.dev](https://carlosperezcruz.dev) (`SITE_URL` en `src/content/site.ts`).
- Los binarios de las formas están en el repositorio, así que Vercel no necesita ejecutar el baker.

GitHub Actions ejecuta typecheck, lint, tests y build en cada push y en cada pull request. Un segundo job compila la web y pasa los tests e2e con Playwright (escritorio y Pixel 7): Principios, terminal, «Tu nombre en arcilla», la franja 3D en móvil y la navegación entre páginas e idiomas sin errores en consola. Si fallan, el informe HTML queda como artefacto de la ejecución.

## Decisiones técnicas (ADR)

| ADR                                                      | Decisión                                                |
| -------------------------------------------------------- | ------------------------------------------------------- |
| [0001](docs/adr/0001-monorepo-npm-workspaces.md)         | Monorepo con npm workspaces                             |
| [0002](docs/adr/0002-html-primero.md)                    | HTML primero, 3D como capa decorativa                   |
| [0003](docs/adr/0003-instancedmesh-morphing.md)          | Partículas con InstancedMesh y morphing en shader       |
| [0004](docs/adr/0004-formas-precalculadas.md)            | Formas precalculadas y cuantizadas                      |
| [0005](docs/adr/0005-contenido-tipado.md)                | Contenido tipado en TypeScript en lugar de MDX          |
| [0006](docs/adr/0006-sin-backend.md)                     | Sin backend propio                                      |
| [0007](docs/adr/0007-formas-de-texto-en-el-navegador.md) | Formas de texto generadas en el navegador               |
| [0008](docs/adr/0008-canvas-transparente-y-capas.md)     | Canvas transparente y contenido por detrás de la escena |
| [0009](docs/adr/0009-franja-3d-en-movil.md)              | Franja 3D fija y scroll por bloques en móvil            |
| [0010](docs/adr/0010-prerenderizado-y-idioma.md)         | Pre-renderizado en el build e idioma por navegador      |

## Certificaciones

- **[Three.js Journey](https://threejs-journey.com/certificate/view/53367/threejs-journey)**, de Bruno Simon (diciembre de 2026): el curso completo de Three.js, con todas las lecciones y pruebas superadas.

## Contacto

**Carlos Pérez Cruz** · Ingeniero informático (Universidad de Granada) · Sevilla

[LinkedIn](https://www.linkedin.com/in/carlosperezcruz/) · [GitHub](https://github.com/capcrz12)

## Licencia

El código se publica bajo la [licencia MIT](LICENSE). Los textos personales, la fotografía y el CV son © Carlos Pérez Cruz y no se incluyen en esa licencia.
