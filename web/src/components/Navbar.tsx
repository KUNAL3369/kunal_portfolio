import { useState, useEffect, type CSSProperties } from 'react'
import { personal } from '../data/content'
import { Menu, X, Compass, Layers, Briefcase, GraduationCap, Cpu, Mail, FileText } from 'lucide-react'
import { navigate, useHashRoute } from '../lib/router'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { id: 'hero', label: 'Overview', icon: Compass, color: '#FB923C' },
  { id: 'systems', label: 'Projects', icon: Layers, color: '#34D399' },
  { id: 'experience', label: 'Experience', icon: Briefcase, color: '#22D3EE' },
  { id: 'education', label: 'Education', icon: GraduationCap, color: '#A78BFA' },
  { id: 'stack', label: 'Skills', icon: Cpu, color: '#FBBF24' },
  { id: 'contact', label: 'Contact', icon: Mail, color: '#F472B6' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const route = useHashRoute()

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
    const sectionIds = ['hero', 'build', 'principles', 'systems', 'research', 'experience', 'education', 'projects', 'stack', 'contact']
    const els = sectionIds.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            if (id === 'build' || id === 'principles') {
              setActiveSection('hero')
            } else if (id === 'projects' || id === 'research') {
              setActiveSection('systems')
            } else {
              setActiveSection(id)
            }
          }
        })
      },
      { threshold: 0.2, rootMargin: '-80px 0px -40px 0px' }
    )

    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    if (!isOnPage('/')) {
      navigate('/')
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Primary Sidebar Navigation"
        className="hidden md:flex fixed top-0 left-0 bottom-0 w-[232px] z-50 flex-col justify-between px-4 py-6 bg-[var(--nav-bg)] backdrop-blur-md border-r border-[var(--border-soft)]"
      >
        <div>
          {/* Brand Logo */}
          <button
            onClick={() => (isOnPage('/') ? scrollTo('hero') : navigate('/'))}
            className="w-full flex items-center justify-between font-mono text-[15px] font-medium text-[var(--fg)] px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:shadow-[0_0_16px_rgba(255,255,255,0.45)] hover:text-white"
            aria-label="Home"
          >
            <span className="flex items-center">
              <span className="text-[var(--fg-muted)]">[</span>
              <span>KP</span>
              <span className="text-[var(--fg-muted)]">]</span>
            </span>
            <span className="text-[11px] text-[var(--fg-muted-3)]">Applied AI</span>
          </button>

          {/* Vertical Navigation Links */}
          <nav className="mt-8">
            <ul className="flex flex-col gap-2 list-none m-0 p-0">
              {navLinks.map(link => {
                const active = activeSection === link.id
                const Icon = link.icon
                return (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      style={{ '--nav': link.color } as CSSProperties}
                      className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-[14px] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--nav)] hover:shadow-[0_0_16px_var(--nav)] hover:text-[var(--nav)] ${
                        active
                          ? 'border-[var(--nav)] bg-[var(--surface)] text-[var(--nav)] shadow-[0_0_12px_var(--nav)]'
                          : 'border-transparent text-[var(--fg-muted-3)]'
                      }`}
                    >
                      <Icon
                        size={15}
                        style={{ color: link.color }}
                        className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="relative flex-1 text-left">
                        {link.label}
                        <span
                          aria-hidden
                          style={{ background: link.color }}
                          className={`absolute -bottom-1 left-0 right-0 h-[1.5px] transition-transform duration-300 origin-left ${
                            active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>

        {/* Sidebar Footer: Resume CTA + Theme Toggle */}
        <div className="pt-4 border-t border-[var(--border-soft)] flex items-center gap-2">
          <a
            href={personal.resume}
            target="_blank"
            rel="noopener noreferrer"
            style={{ '--nav': '#60A5FA' } as CSSProperties}
            className="group flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border-hi)] text-[var(--fg)] text-[13px] font-medium hover:border-[var(--nav)] hover:shadow-[0_0_16px_var(--nav)] hover:-translate-y-0.5 hover:text-[var(--nav)] transition-all duration-300 whitespace-nowrap"
          >
            <FileText size={14} className="text-[#60A5FA] shrink-0 transition-transform duration-300 group-hover:scale-110" />
            <span>Resume</span>
            <span className="text-[var(--fg-muted)] group-hover:text-[#60A5FA] transition-colors">↗</span>
          </a>
          <ThemeToggle />
        </div>
      </aside>

      {/* Mobile Top Bar + Drawer */}
      <nav
        className={`md:hidden fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[var(--nav-bg)] backdrop-blur-md border-b border-[var(--border-soft)]'
            : 'bg-transparent'
        }`}
      >
        <div className="px-5 flex items-center justify-between h-16">
          <button
            onClick={() => (isOnPage('/') ? scrollTo('hero') : navigate('/'))}
            className="font-mono text-[15px] font-medium text-[var(--fg)] px-2.5 py-1.5 rounded-lg border border-transparent transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:shadow-[0_0_16px_rgba(255,255,255,0.45)] hover:text-white flex items-center"
            aria-label="Home"
          >
            <span className="text-[var(--fg-muted)]">[</span>
            <span>KP</span>
            <span className="text-[var(--fg-muted)]">]</span>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-[var(--fg)] hover:bg-[var(--surface)] rounded-lg p-2 transition-colors"
            aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="bg-[var(--drawer-bg)] backdrop-blur-md border-b border-[var(--border-soft)] px-6 py-5">
            <ul className="flex flex-col gap-2 list-none m-0 p-0">
              {navLinks.map(link => {
                const active = activeSection === link.id
                const Icon = link.icon
                return (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      style={{ '--nav': link.color } as CSSProperties}
                      className={`group w-full flex items-center gap-2.5 text-left px-3 py-2.5 rounded-lg border text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--nav)] hover:shadow-[0_0_16px_var(--nav)] hover:text-[var(--nav)] ${
                        active
                          ? 'border-[var(--nav)] bg-[var(--surface)] text-[var(--nav)]'
                          : 'border-transparent text-[var(--fg-muted-3)]'
                      }`}
                    >
                      <Icon size={15} style={{ color: link.color }} className="shrink-0" />
                      <span>{link.label}</span>
                    </button>
                  </li>
                )
              })}
              <li className="pt-2 border-t border-[var(--border-soft)] mt-2">
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  style={{ '--nav': '#60A5FA' } as CSSProperties}
                  className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg border border-[var(--border-hi)] text-[var(--fg)] text-sm font-medium hover:border-[var(--nav)] hover:shadow-[0_0_16px_var(--nav)] hover:text-[var(--nav)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText size={15} className="text-[#60A5FA]" />
                    Resume
                  </span>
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
    </>
  )
}
