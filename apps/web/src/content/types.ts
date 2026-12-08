import type { DayPart } from '../lib/timeOfDay'
import type { TerminalText } from '../lib/commands'
import type { ShapeName } from '../scene/shapes/generated'
import type {
  CertificationIssuer,
  HighlightTechId,
  PrincipleId,
  ProjectId,
  SectionId,
  StackGroupId,
} from './profile'

export const LANGS = ['es', 'en'] as const
export type Lang = (typeof LANGS)[number]

export interface ExperienceItem {
  company: string
  client?: string
  role: string
  period: string
  summary: string
  highlights: string[]
  tech: string[]
}

/** Caso de estudio largo de un proyecto, en su página propia (/es/proyectos/:id). */
export interface CaseStudyContent {
  summary: string
  /** Aviso bajo el título de las capturas (por ejemplo, si usan datos de ejemplo). */
  screenshotsNote?: string
  /** Texto de cada captura, con las mismas claves que `projectMeta[id].screenshots`. */
  screenshots: Record<string, { alt: string; caption: string }>
  architecture: {
    intro: string
    tiers: { title: string; items: { name: string; detail: string }[] }[]
    flows: string[]
  }
  challenges: { title: string; body: string }[]
  differently: string[]
}

export interface ProjectContent {
  name: string
  tagline: string
  client: string
  role: string
  problem: string
  solution: string
  decisions: string[]
  outcome: string
  caseStudy?: CaseStudyContent
}

export interface Content {
  meta: { title: string; description: string; locale: string; ogImageAlt: string }
  nav: {
    sections: Record<SectionId, string>
    skipToContent: string
    cv: string
    howItsBuilt: string
    home: string
    switchLanguage: string
    themeLight: string
    themeDark: string
    soundOn: string
    soundOff: string
    moldOn: string
    moldOff: string
    pause: string
    resume: string
    sectionNav: string
    terminal: string
    /** «Leer más» / «Ver menos» de los bloques plegables en móvil. */
    readMore: string
    readLess: string
  }
  loader: string
  hero: {
    /**
     * Saludo según la franja del día del visitante (lib/timeOfDay.ts). Con null, el neutro: el del
     * HTML pre-renderizado, antes de saber la hora.
     */
    greeting: (part: DayPart | null) => string
    /** Saludo del enlace personalizado (?para=Acme), también según la franja del día. */
    personalGreeting: (company: string, part: DayPart | null) => string
    /** Sufijo del título de la página con enlace personalizado. */
    forCompany: (company: string) => string
    role: string
    degree: string
    tagline: string
    ctaProjects: string
    ctaCv: string
    scrollHint: string
  }
  about: {
    title: string
    photoAlt: string
    paragraphs: string[]
    location: string
    availability: string
  }
  experience: {
    title: string
    items: ExperienceItem[]
    educationTitle: string
    education: { degree: string; school: string; period: string }
    languagesTitle: string
    languages: string[]
    certificationsTitle: string
    /** Enlace a la sección de certificaciones; recibe cuántas hay. */
    certificationsLink: (count: number) => string
  }
  certifications: {
    title: string
    intro: string
    issuers: Record<CertificationIssuer, string>
    verify: string
    /** Fecha de emisión ya formateada, p. ej. «diciembre de 2026». */
    issued: (date: string) => string
    badgeAlt: (name: string) => string
  }
  principles: {
    title: string
    intro: string
    items: Record<PrincipleId, { title: string; body: string; proof: string }>
  }
  stack: {
    title: string
    intro: string
    highlights: Record<HighlightTechId, { name: string; body: string }>
    groupsTitle: string
    groups: Record<StackGroupId, string>
  }
  projects: {
    title: string
    intro: string
    labels: {
      client: string
      role: string
      problem: string
      solution: string
      decisions: string
      outcome: string
      stack: string
      demo: string
      repo: string
      caseStudy: string
    }
    items: Record<ProjectId, ProjectContent>
    caseStudy: {
      back: string
      screenshotsTitle: string
      architectureTitle: string
      flowsTitle: string
      challengesTitle: string
      differentlyTitle: string
      stackTitle: string
      openImage: string
    }
  }
  play: {
    title: string
    intro: string
    label: string
    placeholder: string
    submit: string
    copy: string
    copied: string
    copyFallback: string
    noWebgl: string
  }
  contact: {
    title: string
    intro: string
    name: string
    email: string
    message: string
    submit: string
    sending: string
    sent: string
    error: string
    or: string
    availability: string
  }
  terminal: TerminalText & {
    title: string
    welcome: string
    label: string
    close: string
  }
  footer: { built: string; source: string; rights: string }
  shapes: Record<ShapeName, string>
  /** Descripción accesible de una forma hecha con un texto (empresa o nombre del visitante). */
  shapeText: (text: string) => string
  cv: {
    title: string
    print: string
    back: string
    summaryTitle: string
    summary: string
    experienceTitle: string
    projectsTitle: string
    skillsTitle: string
    contactTitle: string
  }
  howItsBuilt: {
    title: string
    intro: string
    back: string
    panel: {
      fps: string
      frame: string
      instances: string
      calls: string
      triangles: string
      points: string
    }
    labHint: string
    sections: { title: string; body: string[] }[]
    architectureTitle: string
    adrTitle: string
    adrs: { id: string; title: string; file: string }[]
  }
  notFound: { title: string; body: string; back: string }
  /** Página de error de las rutas: un fallo inesperado al pintar o al navegar. */
  error: { title: string; body: string; reload: string; home: string }
}
