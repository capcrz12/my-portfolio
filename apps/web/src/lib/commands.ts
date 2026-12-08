/**
 * Lógica de la terminal (Ctrl/⌘+K): convierte una línea en texto de salida y acciones.
 * Es una función pura para poder testearla; las acciones las ejecuta CommandPalette.tsx.
 */
import type { SectionId } from '../content/profile'
import type { Lang } from '../content/types'
import { parseDayPart, type DayPart } from './timeOfDay'

export type Action =
  | { type: 'scroll'; id: SectionId }
  | { type: 'cv' }
  | { type: 'lang'; value: Lang }
  | { type: 'open'; url: string }
  | { type: 'theme'; value: 'dark' | 'light' }
  /** Franja del día forzada, o null para volver a seguir el reloj. */
  | { type: 'time'; value: DayPart | null }
  | { type: 'sound'; value: boolean }
  | { type: 'pause' }
  | { type: 'clay'; text: string }
  | { type: 'hire' }
  | { type: 'clear' }
  | { type: 'close' }

export interface CommandResult {
  lines: string[]
  actions: Action[]
}

/** Textos de la terminal en el idioma de la página (content.terminal). */
export interface TerminalText {
  help: Record<CommandName, string>
  helpTitle: string
  whoami: string[]
  hire: string[]
  unknown: (command: string) => string
  usage: (usage: string) => string
  going: (target: string) => string
  done: string
}

export interface CommandContext {
  text: TerminalText
  links: { linkedin: string; github: string; email: string }
}

const SECTIONS = [
  'about',
  'experience',
  'principles',
  'stack',
  'projects',
  'certifications',
  'play',
  'contact',
] as const

export const COMMANDS = [
  'help',
  'whoami',
  ...SECTIONS,
  'cv',
  'lang',
  'theme',
  'time',
  'sound',
  'pause',
  'clay',
  'linkedin',
  'github',
  'email',
  'sudo hire carlos',
  'clear',
  'exit',
] as const
export type CommandName = (typeof COMMANDS)[number]

const ok = (lines: string[], ...actions: Action[]): CommandResult => ({ lines, actions })

export function runCommand(input: string, { text, links }: CommandContext): CommandResult {
  const line = input.trim().replace(/\s+/g, ' ')
  if (!line) return ok([])
  const [name = '', ...rest] = line.split(' ')
  const command = name.toLowerCase()
  const arg = rest.join(' ')

  if (line.toLowerCase() === 'sudo hire carlos') return ok(text.hire, { type: 'hire' })
  // Antes abría el certificado de Three.js; ahora lleva a la sección con todos.
  if (command === 'certificate') {
    return ok([text.going('certifications')], { type: 'scroll', id: 'certifications' })
  }
  if ((SECTIONS as readonly string[]).includes(command)) {
    return ok([text.going(command)], { type: 'scroll', id: command as SectionId })
  }

  switch (command) {
    case 'help':
      return ok([text.helpTitle, ...COMMANDS.map((c) => `  ${c.padEnd(17)}${text.help[c]}`)])
    case 'whoami':
      return ok(text.whoami)
    case 'cv':
      return ok([text.going('cv')], { type: 'cv' })
    case 'lang':
      if (arg === 'es' || arg === 'en') return ok([text.done], { type: 'lang', value: arg })
      return ok([text.usage('lang es|en')])
    case 'theme':
      if (arg === 'dark' || arg === 'light') return ok([text.done], { type: 'theme', value: arg })
      return ok([text.usage('theme dark|light')])
    case 'time': {
      if (arg.toLowerCase() === 'auto') return ok([text.done], { type: 'time', value: null })
      const part = parseDayPart(arg)
      if (part) return ok([text.done], { type: 'time', value: part })
      return ok([text.usage('time morning|afternoon|sunset|night|auto')])
    }
    case 'sound':
      if (arg === 'on' || arg === 'off')
        return ok([text.done], { type: 'sound', value: arg === 'on' })
      return ok([text.usage('sound on|off')])
    case 'pause':
      return ok([text.done], { type: 'pause' })
    case 'clay':
      if (arg) return ok([text.going('play')], { type: 'clay', text: arg })
      return ok([text.usage('clay …')])
    case 'linkedin':
    case 'github':
      return ok([links[command]], { type: 'open', url: links[command] })
    case 'email':
      return ok([links.email], { type: 'open', url: `mailto:${links.email}` })
    case 'clear':
      return ok([], { type: 'clear' })
    case 'exit':
      return ok([], { type: 'close' })
    default:
      return ok([text.unknown(name)])
  }
}

/** Comandos que empiezan por lo escrito, para completar con Tab. */
export function completeCommand(input: string): CommandName[] {
  const prefix = input.trimStart().toLowerCase()
  if (!prefix) return []
  return COMMANDS.filter((c) => c.startsWith(prefix))
}
