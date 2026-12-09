export const profile = {
  name: 'Carlos Pérez',
  fullName: 'Carlos Pérez Cruz',
  initials: 'C.P',
  email: 'carlospcrz01@gmail.com',
  location: 'Sevilla',
  /** Clave pública de Web3Forms (es pública por diseño): el formulario de contacto llega a `email`. */
  contactFormKey: '706eba49-455a-4520-ba7b-8373710403dc',
  links: {
    linkedin: 'https://www.linkedin.com/in/carlosperezcruz/',
    github: 'https://github.com/capcrz12',
    repo: 'https://github.com/capcrz12/my-portfolio',
  },
} as const

export const SECTION_IDS = [
  'hero',
  'about',
  'experience',
  'principles',
  'stack',
  'projects',
  'certifications',
  'play',
  'contact',
] as const
export type SectionId = (typeof SECTION_IDS)[number]

/** Emisores de certificaciones, en el orden en que se muestran sus grupos. */
export const CERTIFICATION_ISSUERS = [
  'claudeAcademy',
  'ciscoNetworkingAcademy',
  'threejsJourney',
] as const
export type CertificationIssuer = (typeof CERTIFICATION_ISSUERS)[number]

export interface Certification {
  id: string
  /** Nombre oficial del curso; no se traduce. */
  name: string
  issuer: CertificationIssuer
  /** Fecha de emisión (AAAA-MM-DD). */
  issued: string
  /** Página pública donde se verifica. */
  url: string
  /** Imagen de la insignia en `public/` (480 px de ancho). */
  image?: { src: string; width: number; height: number }
}

const badge = (id: string) => ({ src: `/img/certifications/${id}.webp`, width: 480, height: 327 })

/**
 * Certificaciones. Para añadir una: su imagen en `public/img/certifications/<id>.webp`
 * y una entrada aquí. Dentro de cada emisor se muestran de la más reciente a la más antigua.
 */
export const certifications: readonly Certification[] = [
  {
    id: 'claude-code-in-action',
    name: 'Claude Code in action',
    issuer: 'claudeAcademy',
    issued: '2026-12-09',
    url: 'https://academy.claude.com/verify/cddc2aa23d13723650f38b4a4c7f5fa5',
    image: badge('claude-code-in-action'),
  },
  {
    id: 'claude-code-101',
    name: 'Claude Code 101',
    issuer: 'claudeAcademy',
    issued: '2026-12-08',
    url: 'https://academy.claude.com/verify/fab486b938b52b77fbccfd513a565fb1',
    image: badge('claude-code-101'),
  },
  {
    id: 'claude-101',
    name: 'Claude 101',
    issuer: 'claudeAcademy',
    issued: '2026-12-08',
    url: 'https://academy.claude.com/verify/87f70221290e7262ace1c872cf80227a',
    image: badge('claude-101'),
  },
  {
    id: 'ai-fluency-framework-foundations',
    name: 'AI Fluency: Framework and foundations',
    issuer: 'claudeAcademy',
    issued: '2026-12-08',
    url: 'https://academy.claude.com/verify/d3fec81dae43684870068fd0080bed66',
    image: badge('ai-fluency-framework-foundations'),
  },
  {
    id: 'introduction-to-modern-ai',
    name: 'Introduction to Modern AI',
    issuer: 'ciscoNetworkingAcademy',
    issued: '2026-12-08',
    url: 'https://www.credly.com/badges/11120486-6582-48a4-8c5e-e09f90e68575',
    // La insignia oficial es cuadrada: va centrada sobre el fondo del certificado, a 480 × 327.
    image: badge('introduction-to-modern-ai'),
  },
  {
    id: 'threejs-journey',
    name: 'Three.js Journey',
    issuer: 'threejsJourney',
    issued: '2026-12-01',
    url: 'https://threejs-journey.com/certificate/view/53367/threejs-journey',
  },
]

/** Certificaciones agrupadas por emisor, cada grupo de la más reciente a la más antigua. */
export function certificationsByIssuer() {
  return CERTIFICATION_ISSUERS.map((issuer) => ({
    issuer,
    items: certifications
      .filter((c) => c.issuer === issuer)
      .sort((a, b) => b.issued.localeCompare(a.issued)),
  })).filter((g) => g.items.length > 0)
}

export const PRINCIPLE_IDS = ['clean', 'scalable', 'maintainable', 'agile'] as const
export type PrincipleId = (typeof PRINCIPLE_IDS)[number]

export const HIGHLIGHT_TECH_IDS = ['react', 'typescript', 'three', 'django'] as const
export type HighlightTechId = (typeof HIGHLIGHT_TECH_IDS)[number]

export const PROJECT_IDS = ['entescultor', 'matematicas', 'sendadigital'] as const
export type ProjectId = (typeof PROJECT_IDS)[number]

/** Captura de un caso de estudio. El texto (alt y pie) está en el contenido, con el mismo `id`. */
export interface Screenshot {
  id: string
  src: string
  width: number
  height: number
  /** Captura de móvil: se muestra más estrecha. */
  mobile?: boolean
}

export const projectMeta: Record<
  ProjectId,
  { year: number; stack: string[]; demo?: string; repo?: string[]; screenshots?: Screenshot[] }
> = {
  entescultor: {
    year: 2024,
    stack: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'npm'],
    demo: 'https://entescultor.com/',
    repo: ['https://github.com/capcrz12/ENTESCULTOR'],
    screenshots: [
      { id: 'home', src: '/img/projects/entescultor/home.webp', width: 1600, height: 790 },
      { id: 'series', src: '/img/projects/entescultor/series.webp', width: 1600, height: 790 },
      { id: 'work', src: '/img/projects/entescultor/work.webp', width: 1600, height: 790 },
      {
        id: 'mobile',
        src: '/img/projects/entescultor/mobile.webp',
        width: 585,
        height: 996,
        mobile: true,
      },
    ],
  },
  matematicas: {
    year: 2026,
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
      'Three.js',
      'Vercel',
      'Cloudflare R2',
    ],
    demo: 'https://matematicas-navy.vercel.app/',
    screenshots: [
      { id: 'home', src: '/img/projects/matematicas/home.webp', width: 1600, height: 900 },
      { id: 'category', src: '/img/projects/matematicas/category.webp', width: 1600, height: 900 },
      { id: 'document', src: '/img/projects/matematicas/document.webp', width: 1600, height: 900 },
      {
        id: 'mobile',
        src: '/img/projects/matematicas/mobile.webp',
        width: 585,
        height: 996,
        mobile: true,
      },
    ],
  },
  sendadigital: {
    year: 2024,
    stack: [
      'Angular',
      'TypeScript',
      'FastAPI',
      'Python',
      'MySQL',
      'MapTiler',
      'Chart.js',
      'Figma',
      'Jira',
      'GitHub',
    ],
    repo: ['https://github.com/capcrz12/TFG', 'https://github.com/capcrz12/TFG-API'],
  },
}

export const stackGroups = {
  frontend: ['React', 'Next.js', 'Angular', 'TypeScript', 'Three.js', 'React Native', 'Expo'],
  backend: ['Django REST Framework', 'FastAPI', 'Node.js', 'Express', 'Python'],
  data: ['PostgreSQL', 'MongoDB', 'Mongoose', 'MySQL'],
  quality: ['Playwright', 'Git', 'GitHub', 'Jira', 'Figma', 'npm'],
  other: ['Blender', 'C++'],
} as const
export type StackGroupId = keyof typeof stackGroups
