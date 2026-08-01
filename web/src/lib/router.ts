import { useEffect, useState } from 'react'

export type Route = string

function parseHash(): string {
  const raw = window.location.hash
  if (!raw || raw === '#' || raw === '#/') return '/'
  return raw.replace(/^#\/?/, '')
}

export function navigate(to: string) {
  window.location.hash = to
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<string>(parseHash)

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function scrollToSection(id: string) {
  if (window.location.hash && parseHash() !== '/') {
    window.location.hash = '/'
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
    })
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
}
