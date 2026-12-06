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
  'play',
  'contact',
] as const
export type SectionId = (typeof SECTION_IDS)[number]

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
