import { create } from 'zustand'
import type { SectionId } from '../content/profile'
import type { Theme } from '../lib/palette'
import type { Visit } from '../lib/guestbookApi'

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
  visits: Visit[]
  highlightedVisit: Visit['id'] | null
  launchedVisit: Visit['id'] | null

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
  setVisits: (visits: Visit[]) => void
  addVisit: (visit: Visit) => void
  highlightVisit: (id: Visit['id'] | null) => void
}

const initialTheme = (): Theme =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
    ? 'dark'
    : 'light'

const initialQuality = (): Quality =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches ? 'low' : 'high'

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
  visits: [],
  highlightedVisit: null,
  launchedVisit: null,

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
  lowerQuality: () =>
    set((s) => ({ quality: s.quality === 'high' ? 'medium' : 'low' })),
  setLoadProgress: (loadProgress) => set({ loadProgress }),
  setSceneReady: () => set({ sceneReady: true, loadProgress: 1 }),
  setActiveSection: (activeSection) => set({ activeSection }),
  launchPlane: () => set({ planeLaunchedAt: performance.now() }),
  setVisits: (visits) => set({ visits }),
  addVisit: (visit) => set((s) => ({ visits: [...s.visits, visit], launchedVisit: visit.id })),
  highlightVisit: (highlightedVisit) => set({ highlightedVisit }),
}))
