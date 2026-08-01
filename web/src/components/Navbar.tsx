import { useState, useEffect } from 'react'
import { personal } from '../data/content'
import { Menu, X } from 'lucide-react'
import { navigate, useHashRoute } from '../lib/router'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { id: 'systems', label: 'Systems' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [railIndex, setRailIndex] = useState(0)
  const route = useHashRoute()
  const totalRail = navLinks.length

  const isOnPage = (r: string) => {
    if (r === '/') return route === '/' || route === ''
    return route.startsWith(r.replace('/', ''))
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const id = window.setInterval(() => {
      setRailIndex(i => (i + 1) % totalRail)
    }, 800)
    return () => window.clearInterval(id)
  }, [totalRail])

  useEffect(() => {
    const sectionIds = ['hero', 'statement', 'systems', 'research', 'experience', 'projects', 'stack', 'about', 'contact']
    const els = sectionIds.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            if (id === 'contact') {
              setActiveSection('about')
            } else if (id === 'projects') {
              setActiveSection('systems')
            } else {
              setActiveSection(id)
            }
          }
        })
      },
      { threshold: 0.25, rootMargin: '-80px 0px -40px 0px' }
    )

    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-[var(--nav-bg)] backdrop-blur-xl border-b border-[var(--border-soft)]'
        : 'bg-transparent'
    }`}>
      <div className="max-w-[1120px] mx-auto px-6 flex items-center justify-between h-16 gap-10">
        {/* Brand Logo */}
        <button
          onClick={() => (isOnPage('/') ? scrollTo('hero') : navigate('/'))}
          className="font-mono text-[16px] font-semibold tracking-[0.04em] text-[var(--fg)] hover:opacity-90 transition-opacity flex items-center"
          aria-label="Home"
        >
          <span className="text-[var(--fg-muted)] font-mono">[</span>
          <span>KP</span>
          <span className="text-[var(--fg-muted)] font-mono">]</span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 ml-auto">
          <ul className="flex items-center gap-8 list-none m-0 p-0">
            {navLinks.map((link, index) => {
              const active = activeSection === link.id
              const highlighted = railIndex === index
              return (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className={`group relative text-[14px] font-medium transition-all duration-300 hover:-translate-y-0.5 py-1 ${
                      highlighted || active
                        ? 'text-[#7C5CFC]'
                        : 'text-[var(--fg-muted)] hover:text-[#7C5CFC]'
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute -inset-x-3 -inset-y-1.5 rounded-full border border-[#7C5CFC]/25 bg-[#7C5CFC]/10 shadow-[0_0_16px_rgba(124,92,252,0.4)] transition-opacity duration-500 ${
                        highlighted ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />
                    <span className="relative z-10">{link.label}</span>
                    <span
                      className={`absolute -bottom-1 left-0 right-0 h-[2px] bg-[#7C5CFC] transition-all duration-300 origin-left ${
                        active
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Resume CTA */}
          <a
            href={personal.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border-hi)] text-[var(--fg)] text-[13px] font-medium hover:border-[#7C5CFC] hover:shadow-[0_0_16px_rgba(124,92,252,0.35)] hover:-translate-y-0.5 hover:text-[#7C5CFC] transition-all duration-300 whitespace-nowrap"
          >
            <span>Resume</span>
            <span className="text-[var(--fg-muted)] group-hover:text-[#9EA6B5] transition-colors">↗</span>
          </a>
          <ThemeToggle />
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-[var(--fg)] hover:text-[#7C5CFC] p-2 focus:outline-none transition-colors ml-auto"
          aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[var(--drawer-bg)] backdrop-blur-2xl border-b border-[var(--border-soft)] px-6 py-6 transition-all">
          <ul className="flex flex-col gap-4 list-none m-0 p-0">
            {navLinks.map(link => {
              const active = activeSection === link.id
              return (
                <li key={link.id} className="border-b border-[var(--border-soft)] pb-3">
                  <button
                    onClick={() => scrollTo(link.id)}
                    className={`w-full text-left text-base font-medium transition-all duration-300 hover:-translate-y-0.5 hover:text-[#7C5CFC] ${
                      active ? 'text-[#7C5CFC]' : 'text-[var(--fg-muted)]'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              )
            })}
            <li className="pt-2">
              <a
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between w-full px-4 py-3 rounded-lg border border-[var(--border-hi)] text-[var(--fg)] text-sm font-medium hover:border-[#7C5CFC] hover:shadow-[0_0_16px_rgba(124,92,252,0.35)] hover:text-[#7C5CFC] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Resume</span>
                <span className="text-[var(--fg-muted)]">↗</span>
              </a>
              <div className="mt-3">
                <ThemeToggle />
              </div>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
