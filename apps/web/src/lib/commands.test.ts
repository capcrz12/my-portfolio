import { describe, expect, it } from 'vitest'
import { dictionaries } from '../content'
import { COMMANDS, completeCommand, runCommand, type CommandContext } from './commands'

const ctx: CommandContext = {
  text: dictionaries.es.terminal,
  links: {
    linkedin: 'https://linkedin.example',
    github: 'https://github.example',
    email: 'me@example.com',
  },
}

describe('terminal', () => {
  it('help lista todos los comandos', () => {
    const { lines } = runCommand('help', ctx)
    for (const c of COMMANDS) expect(lines.some((l) => l.includes(c))).toBe(true)
  })

  it('las secciones hacen scroll', () => {
    expect(runCommand('projects', ctx).actions).toEqual([{ type: 'scroll', id: 'projects' }])
    expect(runCommand('  Contact ', ctx).actions).toEqual([{ type: 'scroll', id: 'contact' }])
  })

  it('valida los argumentos', () => {
    expect(runCommand('theme dark', ctx).actions).toEqual([{ type: 'theme', value: 'dark' }])
    expect(runCommand('theme blue', ctx).actions).toEqual([])
    expect(runCommand('time night', ctx).actions).toEqual([{ type: 'time', value: 'night' }])
    expect(runCommand('time atardecer', ctx).actions).toEqual([{ type: 'time', value: 'sunset' }])
    expect(runCommand('time auto', ctx).actions).toEqual([{ type: 'time', value: null }])
    expect(runCommand('time lunch', ctx).actions).toEqual([])
    expect(runCommand('lang en', ctx).actions).toEqual([{ type: 'lang', value: 'en' }])
    expect(runCommand('sound off', ctx).actions).toEqual([{ type: 'sound', value: false }])
  })

  it('clay moldea el texto completo, con espacios', () => {
    expect(runCommand('clay Ana López', ctx).actions).toEqual([{ type: 'clay', text: 'Ana López' }])
    expect(runCommand('clay', ctx).actions).toEqual([])
  })

  it('certificate lleva a la sección de certificaciones', () => {
    expect(runCommand('certificate', ctx).actions).toEqual([
      { type: 'scroll', id: 'certifications' },
    ])
  })

  it('abre enlaces y el correo', () => {
    expect(runCommand('github', ctx).actions).toEqual([
      { type: 'open', url: 'https://github.example' },
    ])
    expect(runCommand('email', ctx).actions).toEqual([
      { type: 'open', url: 'mailto:me@example.com' },
    ])
  })

  it('tiene su easter egg y avisa de los comandos desconocidos', () => {
    expect(runCommand('sudo hire carlos', ctx).actions).toEqual([{ type: 'hire' }])
    const unknown = runCommand('rm -rf /', ctx)
    expect(unknown.actions).toEqual([])
    expect(unknown.lines[0]).toContain('rm')
  })

  it('completa por prefijo', () => {
    expect(completeCommand('pro')).toEqual(['projects'])
    expect(completeCommand('c')).toEqual(['certifications', 'contact', 'cv', 'clay', 'clear'])
    expect(completeCommand('')).toEqual([])
  })
})
