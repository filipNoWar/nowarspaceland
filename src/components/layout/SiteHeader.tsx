import { Link, NavLink } from 'react-router-dom'
import { useScrolled } from '@/hooks/useScrolled'
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher'
import { FontSwitcher } from '@/components/theme/FontSwitcher'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { to: '/escritos', label: 'Escritos' },
  { to: '/musica', label: 'Música' },
  { to: '/fotografia', label: 'Fotografía' },
  { to: '/disenos', label: 'Diseños' },
]

export function SiteHeader() {
  const scrolled = useScrolled()

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'glass border-b border-border/30 py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Logo / nombre */}
        <Link
          to="/"
          className="font-display text-lg font-semibold tracking-tight text-foreground transition-opacity hover:opacity-70"
        >
          Filip Nowar
        </Link>

        {/* Navegación central */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'text-sm transition-colors',
                  isActive
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Controles derecha */}
        <div className="flex items-center gap-1">
          <FontSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  )
}
