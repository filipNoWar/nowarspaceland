import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useFont, type FontId } from '@/hooks/useFont'
import { Type } from 'lucide-react'

export function FontSwitcher() {
  const { font, setFont, fonts } = useFont()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Cambiar tipografía"
      >
        <Type size={15} />
        <span className="hidden sm:inline">Fuente</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {fonts.map(f => (
          <DropdownMenuItem
            key={f.id}
            onClick={() => setFont(f.id as FontId)}
            className={font === f.id ? 'bg-accent/20' : ''}
          >
            <span className="flex flex-col">
              <span className={font === f.id ? 'font-medium' : ''}>{f.name}</span>
              <span className="text-xs text-muted-foreground">{f.display} — {f.body}</span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
