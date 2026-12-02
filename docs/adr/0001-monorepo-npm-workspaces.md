# ADR-0001 · Monorepo con npm workspaces

- **Estado:** aceptada
- **Fecha:** 2026-09

## Contexto

El proyecto tiene dos piezas con ciclos de vida distintos:

- `apps/web`: la web (Vite + React + TypeScript), que se despliega.
- `tools/shape-baker`: un script de Node que genera offline las formas de las partículas y escribe `apps/web/public/shapes/*.bin` y `apps/web/src/scene/shapes/generated.ts`.

Ambas dependen de `three` y comparten convenciones (Prettier, EditorConfig, versión de Node). Tenerlas en repositorios separados obligaría a copiar los binarios a mano de uno a otro.

## Decisión

Un único repositorio con **npm workspaces** (`package.json` raíz), sin herramientas extra (Nx, Turborepo, pnpm). Los scripts de la raíz delegan en cada workspace: `npm run dev`, `npm run bake`, `npm run build`, `npm test`.

## Consecuencias

- ✅ Un solo `npm install` y un único `package-lock.json`.
- ✅ El baker escribe directamente en la carpeta de la web: el contrato entre ambos (`generated.ts`) está tipado y versionado.
- ✅ Ninguna herramienta de monorepo extra: npm viene con Node.
- ⚠️ No hay caché de tareas ni builds incrementales entre paquetes; con dos paquetes no compensa.
- ⚠️ Si se añade el backend (Django) al repo, quedará fuera de los workspaces de npm y tendrá su propio entorno de Python.
