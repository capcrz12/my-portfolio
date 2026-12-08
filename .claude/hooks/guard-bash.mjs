// Hook PreToolUse (Bash): refuerza las reglas del flujo de trabajo de CLAUDE.md.
//
// - `gh pr merge` siempre pide confirmación: solo se mergea con el visto bueno de Carlos.
// - Nunca se commitea ni se pushea en `main`.
// - Sin atribución de Claude en commits, PRs ni issues.
//
// Recibe el evento por stdin (JSON) y responde con una decisión en stdout.
// Ante cualquier error sale sin decidir, para no bloquear por un fallo del propio hook.
import { execFileSync } from 'node:child_process'

const ATTRIBUTION = /co-authored-by:\s*claude|generated with \[?claude code/i
const COMMIT = /\bgit\s+(?:-C\s+\S+\s+)?commit\b/
const PUSH = /\bgit\s+(?:-C\s+\S+\s+)?push\b/
const PUSH_TO_MAIN = /\bgit\s+(?:-C\s+\S+\s+)?push\b[^\n;&|]*[\s:+]main(?=\s|$|[;&|])/
const PR_MERGE = /\bgh\s+pr\s+merge\b/
const WRITES_TEXT =
  /\bgit\s+(?:-C\s+\S+\s+)?commit\b|\bgh\s+(?:pr|issue)\s+(?:create|edit|comment)\b/

function respond(permissionDecision, permissionDecisionReason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision,
        permissionDecisionReason,
      },
    }),
  )
  process.exit(0)
}

function currentBranch(cwd) {
  try {
    return execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {
    return null
  }
}

let raw = ''
for await (const chunk of process.stdin) raw += chunk

let command, cwd
try {
  const input = JSON.parse(raw)
  command = input.tool_input?.command ?? ''
  cwd = input.cwd || process.cwd()
} catch {
  process.exit(0)
}

if (WRITES_TEXT.test(command) && ATTRIBUTION.test(command)) {
  respond(
    'deny',
    'Sin atribución de Claude (CLAUDE.md): quita "Co-Authored-By: Claude…" y "Generated with Claude Code" del mensaje.',
  )
}

if (PUSH_TO_MAIN.test(command)) {
  respond('deny', 'Nunca se pushea a main (CLAUDE.md): trabaja en la rama del issue y abre una PR.')
}

if ((COMMIT.test(command) || PUSH.test(command)) && currentBranch(cwd) === 'main') {
  respond(
    'deny',
    'Estás en main y nunca se trabaja directamente en main (CLAUDE.md): saca la rama del issue con `gh issue develop`.',
  )
}

if (PR_MERGE.test(command)) {
  respond('ask', 'Mergear requiere el visto bueno explícito de Carlos (CLAUDE.md, paso 7).')
}

process.exit(0)
