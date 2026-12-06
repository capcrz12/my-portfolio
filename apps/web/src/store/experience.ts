import { create } from 'zustand'
import type { SectionId } from '../content/profile'
import type { Theme } from '../lib/palette'
import { dayPartAt, dayPartFromSearch, type DayPart } from '../lib/timeOfDay'

export type Quality = 'high' | 'medium' | 'low'

interface ExperienceState {
  theme: Theme
  sound: boolean
  mold: boolean
  paused: boolean
  reducedMotion: boolean
  quality: Quality
  loadProgress: number
  sceneReady: boolean
  activeSection: SectionId
  planeLaunchedAt: number | null
  /** Empresa del enlace personalizado (?para=); las bolitas forman su nombre en el hero. */
  company: string | null
  /** Texto que el visitante ha moldeado en arcilla. */
  visitorName: string | null
  terminalOpen: boolean
  /** Franja del día que matiza la escena (ver lib/timeOfDay.ts). */
  dayPart: DayPart
  /** Si la franja se ha forzado (`?hora=` o la terminal) en lugar de seguir el reloj. */
  dayPartForced: boolean

  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  toggleSound: () => void
  toggleMold: () => void
  togglePaused: () => void
  setReducedMotion: (value: boolean) => void
  lowerQuality: () => void
  setLoadProgress: (value: number) => void
  setSceneReady: () => void
  setActiveSection: (id: SectionId) => void
  launchPlane: () => void
  setCompany: (company: string | null) => void
  setVisitorName: (name: string | null) => void
  setTerminalOpen: (open: boolean) => void
  /** Fuerza una franja; con null vuelve a seguir el reloj. */
  setDayPart: (part: DayPart | null) => void
  /** Actualiza la franja con la hora actual, si no está forzada. */
  syncDayPart: () => void
}

const initialTheme = (): Theme =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
    ? 'dark'
    : 'light'

// En móvil se empieza en calidad media (sombras y AO a media resolución) para que se aprecie el
// volumen; PerformanceMonitor la baja sola si el dispositivo no llega.
// Con un navegador automatizado (tests e2e en CI, sin GPU) se empieza en baja: la escena se
// renderiza por software y en alta bloquea el hilo principal.
const initialQuality = (): Quality => {
  if (typeof window === 'undefined') return 'high'
  if (navigator.webdriver) return 'low'
  return window.matchMedia('(pointer: coarse)').matches ? 'medium' : 'high'
}

const forcedDayPart = (): DayPart | null =>
  typeof window === 'undefined' ? null : dayPartFromSearch(window.location.search)

export const useExperience = create<ExperienceState>((set, get) => ({
  theme: initialTheme(),
  sound: false,
  mold: false,
  paused: false,
  reducedMotion: false,
  quality: initialQuality(),
  loadProgress: 0,
  sceneReady: false,
  activeSection: 'hero',
  planeLaunchedAt: null,
  company: null,
  visitorName: null,
  terminalOpen: false,
  dayPart: forcedDayPart() ?? dayPartAt(new Date().getHours()),
  dayPartForced: forcedDayPart() !== null,

  setTheme: (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Sin almacenamiento (modo privado): el tema no se recuerda.
    }
    set({ theme })
  },
  toggleTheme: () => get().setTheme(get().theme === 'dark' ? 'light' : 'dark'),
  toggleSound: () => set((s) => ({ sound: !s.sound })),
  toggleMold: () => set((s) => ({ mold: !s.mold })),
  togglePaused: () => set((s) => ({ paused: !s.paused })),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  lowerQuality: () => set((s) => ({ quality: s.quality === 'high' ? 'medium' : 'low' })),
  setLoadProgress: (loadProgress) => set({ loadProgress }),
  setSceneReady: () => set({ sceneReady: true, loadProgress: 1 }),
  setActiveSection: (activeSection) => set({ activeSection }),
  launchPlane: () => set({ planeLaunchedAt: performance.now() }),
  setCompany: (company) => set({ company }),
  setVisitorName: (visitorName) => set({ visitorName }),
  setTerminalOpen: (terminalOpen) => set({ terminalOpen }),
  setDayPart: (part) =>
    set(
      part
        ? { dayPart: part, dayPartForced: true }
        : { dayPart: dayPartAt(new Date().getHours()), dayPartForced: false },
    ),
  syncDayPart: () => {
    if (get().dayPartForced) return
    const dayPart = dayPartAt(new Date().getHours())
    if (dayPart !== get().dayPart) set({ dayPart })
  },
}))
