import { useEffect, useState } from 'react'
import { getAllWritings, GENRE_LABELS, type Writing, type Genre } from '@/lib/writings'
import { WritingCard } from '@/components/writings/WritingCard'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { cn } from '@/lib/utils'

type FilterValue = 'todos' | Genre

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'cronica', label: GENRE_LABELS.cronica },
  { value: 'reflexion', label: GENRE_LABELS.reflexion },
  { value: 'cancion', label: GENRE_LABELS.cancion },
  { value: 'relato', label: GENRE_LABELS.relato },
]

export default function EscritosPage() {
  const [writings, setWritings] = useState<Writing[]>([])
  const [filter, setFilter] = useState<FilterValue>('todos')

  useEffect(() => {
    getAllWritings().then(setWritings)
  }, [])

  const filtered = filter === 'todos'
    ? writings
    : writings.filter(w => w.genero === filter)

  return (
    <main className="min-h-screen pt-28 pb-0">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Encabezado */}
        <h1
          className="mb-10 font-display font-bold leading-none text-foreground"
          style={{ fontSize: 'clamp(3rem, 7vw, 9rem)' }}
        >
          Escritos
        </h1>

        {/* Filtros */}
        <div
          className="mb-12 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar por género"
        >
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                filter === value
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <p className="text-muted-foreground">Cargando escritos…</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map(writing => (
              <WritingCard key={writing.slug} writing={writing} />
            ))}
          </div>
        )}
      </div>

      <SiteFooter />
    </main>
  )
}
