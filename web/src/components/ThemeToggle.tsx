import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../lib/theme'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hi)] text-[var(--fg-muted-3)] hover:border-[#34D399] hover:text-[#34D399] hover:shadow-[0_0_16px_rgba(52,211,153,0.35)] hover:-translate-y-0.5 transition-all duration-300 shrink-0"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
