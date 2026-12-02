import { BEAD_COLORS, hash01, type BeadColor } from './palette'

export interface Visit {
  id: string
  name: string
  message: string
  color: BeadColor
  createdAt: string
  /** Visita enviada desde este navegador y todavía sin moderar. */
  pending?: boolean
  /** Bolita decorativa del modo demo, sin nombre ni mensaje. */
  demo?: boolean
}

export interface NewVisit {
  name: string
  message: string
  color: BeadColor
  turnstileToken?: string
}

interface ApiVisit {
  id: number
  name: string
  message: string
  color: BeadColor
  created_at: string
}

const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? ''
const LOCAL_KEY = 'guestbook:mine'

export const isDemoMode = !API_URL

function readLocal(): Visit[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) ?? '[]') as Visit[]
  } catch {
    return []
  }
}

function saveLocal(visit: Visit): void {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify([...readLocal(), visit]))
  } catch {
    // Sin almacenamiento: la bolita solo vive en esta sesión.
  }
}

function demoVisits(count = 70): Visit[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `demo-${i}`,
    name: '',
    message: '',
    color: BEAD_COLORS[Math.floor(hash01(i + 7) * BEAD_COLORS.length)]!,
    createdAt: new Date(2026, 0, 1 + i).toISOString(),
    demo: true,
  }))
}

export async function fetchVisits(signal?: AbortSignal): Promise<Visit[]> {
  const mine = readLocal()
  if (isDemoMode) return [...demoVisits(), ...mine]
  const res = await fetch(`${API_URL}/api/visits/?page_size=500`, { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = (await res.json()) as { results: ApiVisit[] }
  const approved = data.results.map<Visit>((v) => ({
    id: String(v.id),
    name: v.name,
    message: v.message,
    color: v.color,
    createdAt: v.created_at,
  }))
  const approvedIds = new Set(approved.map((v) => v.id))
  return [...approved, ...mine.filter((v) => !approvedIds.has(v.id))]
}

export async function createVisit(input: NewVisit): Promise<Visit> {
  const base = {
    name: input.name.trim(),
    message: input.message.trim(),
    color: input.color,
    createdAt: new Date().toISOString(),
    pending: true,
  }
  if (isDemoMode) {
    const visit = { ...base, id: `local-${Date.now()}` }
    saveLocal(visit)
    return visit
  }
  const res = await fetch(`${API_URL}/api/visits/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: base.name,
      message: base.message,
      color: base.color,
      turnstile_token: input.turnstileToken ?? '',
    }),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const created = (await res.json()) as { id: number }
  const visit = { ...base, id: String(created.id) }
  saveLocal(visit)
  return visit
}
