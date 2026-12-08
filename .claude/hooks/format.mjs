// Hook PostToolUse (Edit/MultiEdit/Write): formatea con Prettier el archivo que se acaba de tocar.
//
// Usa el Prettier del repo y su configuración, así que respeta `.prettierignore`
// (formas generadas, lockfile…) e ignora extensiones que no conoce.
// Nunca bloquea: si algo falla, lo avisa por stderr y sigue.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join, relative, resolve, isAbsolute } from 'node:path'

let raw = ''
for await (const chunk of process.stdin) raw += chunk

let filePath, projectDir
try {
  const input = JSON.parse(raw)
  filePath = input.tool_input?.file_path
  projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd()
} catch {
  process.exit(0)
}
if (!filePath) process.exit(0)

const file = resolve(projectDir, filePath)
const rel = relative(projectDir, file)
if (rel.startsWith('..') || isAbsolute(rel)) process.exit(0) // fuera del repo

const prettier = join(projectDir, 'node_modules', 'prettier', 'bin', 'prettier.cjs')
if (!existsSync(prettier) || !existsSync(file)) process.exit(0)

try {
  execFileSync(
    process.execPath,
    [prettier, '--write', '--ignore-unknown', '--log-level', 'warn', rel],
    {
      cwd: projectDir,
      stdio: ['ignore', 'ignore', 'pipe'],
    },
  )
} catch (error) {
  process.stderr.write(`Prettier no pudo formatear ${rel}: ${error.stderr ?? error.message}\n`)
}
process.exit(0)
