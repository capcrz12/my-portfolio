# CLAUDE.md

Instrucciones para Claude Code en este repositorio.

## El proyecto

Portfolio personal de Carlos (React 19 + TypeScript + React Three Fiber, desplegado en Vercel). Monorepo con npm workspaces: la web en `apps/web` y el generador de formas en `tools/shape-baker`. Arquitectura, scripts y funcionamiento de la escena: [README.md](README.md). Decisiones técnicas: [docs/adr/](docs/adr/).

## Reglas para cualquier cambio

- **Bilingüe:** todo texto visible va en `apps/web/src/content/es.ts` y `en.ts`. Si falta en un idioma, no compila.
- **Sin backend** ni planes de tenerlo (ADR-0006). El formulario de contacto usa Web3Forms.
- **HTML primero** (ADR-0002): el contenido no depende del 3D. Hay que respetar `prefers-reduced-motion` y que funcione sin WebGL.
- **Pre-renderizado** (ADR-0010): las páginas se renderizan en el build. Lo que solo existe en el navegador (la escena, `window`, la hora…) va en `ClientOnly` o en efectos, nunca durante el render.
- **Contraste AA** en todos los temas y franjas horarias; hay tests que lo comprueban.
- **Formas generadas:** los `.bin` de `apps/web/public/shapes/` salen de `npm run bake` y no se editan a mano.
- **ADR nuevo:** se enlaza también en el README y en la página «Cómo está hecho» (`content/es.ts` y `en.ts`). `content/adr.test.ts` falla si falta.
- En los textos en español se dice «easter egg», nunca «huevo de pascua».

## Flujo de trabajo

Cada tarea (funcionalidad, arreglo, documentación…) sigue estos pasos, en orden:

1. **Planificar.** Antes de tocar nada, proponer cómo se va a hacer y esperar a que Carlos apruebe el plan.
2. **Crear un issue en GitHub** con el plan aprobado (`gh issue create`): idea, alcance propuesto y criterios de aceptación como checklist. Etiquetas: `enhancement`, `bug`, `documentation`, `accessibility`… según corresponda.
3. **Sacar la rama del issue**, partiendo de `main` actualizado:
   ```sh
   git checkout main && git pull
   gh issue develop <número> --name <tipo>/<nombre-corto> --checkout
   ```
   Tipos: `feat/`, `fix/`, `docs/`, `ci/`, `refactor/`. Nunca se trabaja directamente en `main`.
4. **Implementar.** Se puede commitear sin pedir aprobación commit a commit.
5. **Testear** con los mismos comandos que la CI:
   ```sh
   npm run typecheck
   npm run lint
   npm test
   npm run build -w apps/web
   npm run e2e
   ```
   Ojo: `npm run build` desde la raíz también ejecuta `bake` y vuelve a generar los `.bin`; usar `npm run bake` solo si cambian las formas.
   Si el cambio es visual, comprobarlo además en el navegador (móvil y escritorio, tema claro y oscuro).
6. **Abrir la PR** con `gh pr create`. Una PR por tarea. La descripción empieza por `Cierra #<número>` e incluye «Qué cambia» y «Cómo se ha probado».
7. **Esperar el visto bueno de Carlos.** Con la CI en verde, avisarle con el enlace de la PR y no mergear hasta que lo apruebe.
8. **Mergear** solo tras su aprobación:
   ```sh
   gh pr checks --watch
   gh pr merge --merge --delete-branch
   git checkout main && git pull
   ```

## Convenciones

- Commits en formato convencional (`feat: …`, `fix: …`, `docs: …`).
- Sin atribución de Claude en commits ni PRs (nada de `Co-Authored-By` ni «Generated with Claude Code»).
- Textos de issues y PRs en español.
- Decisiones de arquitectura relevantes: un ADR en [docs/adr/](docs/adr/).

## Hooks

`.claude/settings.json` refuerza parte de estas reglas con hooks (scripts en `.claude/hooks/`):

- `gh pr merge` siempre pide confirmación.
- `git commit` y `git push` se bloquean en `main`, igual que cualquier push a `main`.
- Se bloquean commits, PRs e issues que lleven atribución de Claude; además, el ajuste `attribution` está vacío.
- Cada archivo editado se formatea con Prettier (respeta `.prettierignore`).

Si un hook bloquea algo, se corrige la causa; no se desactiva el hook.
