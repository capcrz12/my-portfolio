# CLAUDE.md

Instrucciones para Claude Code en este repositorio.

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
   npm run build
   npm run e2e
   ```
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
