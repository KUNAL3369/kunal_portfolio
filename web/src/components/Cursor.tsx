import { useEffect, useRef, useCallback } from 'react'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: 0, y: 0 })
  const ringPosRef = useRef({ x: 0, y: 0 })

  const updateRing = useCallback(() => {
    const ring = ringRef.current
    if (!ring) return
    ringPosRef.current.x += (posRef.current.x - ringPosRef.current.x) * 0.12
    ringPosRef.current.y += (posRef.current.y - ringPosRef.current.y) * 0.12
    ring.style.transform = `translate(${ringPosRef.current.x - 20}px, ${ringPosRef.current.y - 20}px)`
    requestAnimationFrame(updateRing)
  }, [])

  useEffect(() => {
    const isMobile = window.innerWidth < 1024 || 'ontouchstart' in window
    if (isMobile) return

    document.body.style.cursor = 'none'

    const onMouse = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`
      }
    }

    const onHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isClickable = target.closest('a, button, [data-cursor-hover], .arch-node-group, rect')
      if (ringRef.current) {
        ringRef.current.style.width = isClickable ? '48px' : '40px'
        ringRef.current.style.height = isClickable ? '48px' : '40px'
        ringRef.current.style.borderColor = isClickable ? 'rgba(124,92,252,0.5)' : 'var(--border-strong)'
        ringRef.current.style.background = isClickable ? 'rgba(124,92,252,0.08)' : 'transparent'
      }
    }

    const onDown = () => {
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPosRef.current.x - 20}px, ${ringPosRef.current.y - 20}px) scale(0.85)`
      }
    }

    const onUp = () => {
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPosRef.current.x - 20}px, ${ringPosRef.current.y - 20}px) scale(1)`
      }
    }

    window.addEventListener('mousemove', onMouse)
    window.addEventListener('mouseover', onHover)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    updateRing()

    return () => {
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('mouseover', onHover)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [updateRing])

  return (
    <>
      <div ref={ringRef} className="fixed pointer-events-none z-[9999] rounded-full border transition-[width,height,border-color,background] duration-200 ease-out" style={{ width: 40, height: 40, margin: -20, borderColor: 'var(--border-strong)', background: 'transparent', top: 0, left: 0, willChange: 'transform' }} />
      <div ref={cursorRef} className="fixed pointer-events-none z-[9999] rounded-full bg-[var(--fg-soft)]" style={{ width: 6, height: 6, margin: -3, top: 0, left: 0, willChange: 'transform' }} />
    </>
  )
}
