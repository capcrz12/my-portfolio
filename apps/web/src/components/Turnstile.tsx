import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string
      remove: (id: string) => void
    }
  }
}

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

export const turnstileEnabled = !!SITE_KEY

let scriptPromise: Promise<void> | null = null
function loadScript(): Promise<void> {
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SCRIPT_URL
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('Turnstile no disponible'))
    document.head.appendChild(s)
  })
  return scriptPromise
}

/** Captcha invisible de Cloudflare. Solo se carga si hay clave configurada. */
export function Turnstile({ onToken, theme }: { onToken: (token: string) => void; theme: 'light' | 'dark' }) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!SITE_KEY || !box.current) return
    let widget: string | undefined
    let alive = true
    loadScript()
      .then(() => {
        if (!alive || !box.current || !window.turnstile) return
        widget = window.turnstile.render(box.current, {
          sitekey: SITE_KEY,
          theme,
          size: 'flexible',
          callback: onToken,
        })
      })
      .catch(() => undefined)
    return () => {
      alive = false
      if (widget) window.turnstile?.remove(widget)
    }
  }, [onToken, theme])

  if (!SITE_KEY) return null
  return <div ref={box} className="mt-4" />
}
