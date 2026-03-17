import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useTheme, type ThemeId } from '@/hooks/useTheme'
import { Palette } from 'lucide-react'

export function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme()

  const darkThemes = themes.filter(t => t.id.endsWith('-dark'))
  const lightThemes = themes.filter(t => t.id.endsWith('-light'))

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Cambiar tema de color"
      >
        <Palette size={15} />
        <span className="hidden sm:inline">Tema</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Oscuros</DropdownMenuLabel>
        {darkThemes.map(t => (
          <ThemeItem key={t.id} id={t.id} name={t.name} swatch={t.swatch} active={theme === t.id} onSelect={setTheme} />
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Claros</DropdownMenuLabel>
        {lightThemes.map(t => (
          <ThemeItem key={t.id} id={t.id} name={t.name} swatch={t.swatch} active={theme === t.id} onSelect={setTheme} />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ThemeItem({
  id, name, swatch, active, onSelect,
}: {
  id: ThemeId
  name: string
  swatch: string
  active: boolean
  onSelect: (id: ThemeId) => void
}) {
  return (
    <DropdownMenuItem onClick={() => onSelect(id)} className={active ? 'bg-accent/20' : ''}>
      <span
        className="inline-block h-3.5 w-3.5 flex-shrink-0 rounded-full border border-border/60"
        style={{ backgroundColor: swatch }}
        aria-hidden
      />
      <span className={active ? 'font-medium' : ''}>{name}</span>
    </DropdownMenuItem>
  )
}
