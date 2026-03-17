import { Link } from 'react-router-dom'
import type { Writing } from '@/lib/writings'
import { GENRE_LABELS } from '@/lib/writings'
import { cn } from '@/lib/utils'

interface WritingCardProps {
  writing: Writing
  className?: string
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00')
  return date.toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function WritingCard({ writing, className }: WritingCardProps) {
  return (
    <Link
      to={`/escritos/${writing.slug}`}
      className={cn(
        'group block glass rounded-xl p-6 lg:p-8 transition-all duration-300',
        'hover:border-primary/40 hover:shadow-lg',
        className
      )}
    >
      {/* Género + fecha */}
      <div className="mb-3 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="rounded-full border border-border/50 px-2.5 py-0.5 font-medium uppercase tracking-wider">
          {GENRE_LABELS[writing.genero]}
        </span>
        <span>{formatDate(writing.fecha)}</span>
      </div>

      {/* Título */}
      <h3 className="mb-3 font-display text-xl font-semibold leading-tight text-foreground transition-colors group-hover:text-primary lg:text-2xl">
        {writing.titulo}
      </h3>

      {/* Extracto */}
      <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
        {writing.excerpt}
      </p>

      {/* Leer más */}
      <span className="mt-4 inline-block text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
        Leer →
      </span>
    </Link>
  )
}
