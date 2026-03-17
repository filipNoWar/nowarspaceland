import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getAllWritings, GENRE_LABELS, type Writing } from '@/lib/writings'
import { WritingBody } from '@/components/writings/WritingBody'
import { WritingSignature } from '@/components/writings/WritingSignature'
import { SiteFooter } from '@/components/layout/SiteFooter'

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00')
  return date.toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function WritingPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const [writing, setWriting] = useState<Writing | null>(null)
  const [prev, setPrev] = useState<Writing | null>(null)
  const [next, setNext] = useState<Writing | null>(null)

  useEffect(() => {
    getAllWritings().then(all => {
      const idx = all.findIndex(w => w.slug === slug)
      if (idx === -1) {
        navigate('/escritos', { replace: true })
        return
      }
      setWriting(all[idx])
      setPrev(all[idx + 1] ?? null)   // más antiguo
      setNext(all[idx - 1] ?? null)   // más reciente
    })
  }, [slug, navigate])

  if (!writing) {
    return (
      <main className="flex min-h-screen items-center justify-center pt-28">
        <p className="text-muted-foreground">Cargando…</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-28 pb-0">
      <article className="mx-auto max-w-[65ch] px-6">
        {/* Género + fecha */}
        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <Link to="/escritos" className="hover:text-foreground transition-colors">
            ← Escritos
          </Link>
          <span>·</span>
          <span className="rounded-full border border-border/50 px-2.5 py-0.5 text-xs uppercase tracking-wider">
            {GENRE_LABELS[writing.genero]}
          </span>
          <span>{formatDate(writing.fecha)}</span>
        </div>

        {/* Título */}
        <h1
          className="mb-10 font-display font-bold leading-tight text-foreground"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          {writing.titulo}
        </h1>

        {/* Cuerpo */}
        <WritingBody html={writing.bodyHtml} />

        {/* Firma */}
        <WritingSignature html={writing.signatureHtml} />

        {/* Navegación anterior / siguiente */}
        <nav className="mt-16 mb-4 grid grid-cols-2 gap-4 border-t border-border/30 pt-8" aria-label="Escritos relacionados">
          {prev ? (
            <Link
              to={`/escritos/${prev.slug}`}
              className="group text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="block text-xs uppercase tracking-wider mb-1">Anterior</span>
              <span className="font-display font-semibold text-base group-hover:text-primary transition-colors line-clamp-2">
                {prev.titulo}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              to={`/escritos/${next.slug}`}
              className="group text-right text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="block text-xs uppercase tracking-wider mb-1">Siguiente</span>
              <span className="font-display font-semibold text-base group-hover:text-primary transition-colors line-clamp-2">
                {next.titulo}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </article>

      <SiteFooter />
    </main>
  )
}
