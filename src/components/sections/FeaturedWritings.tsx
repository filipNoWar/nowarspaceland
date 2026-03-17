import { Link } from 'react-router-dom'
import { WritingCard } from '@/components/writings/WritingCard'
import { Button } from '@/components/ui/button'
import type { Writing } from '@/lib/writings'

interface FeaturedWritingsProps {
  writings: Writing[]
}

export function FeaturedWritings({ writings }: FeaturedWritingsProps) {
  return (
    <section id="escritos" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Encabezado de sección */}
        <div className="mb-12 flex items-end justify-between">
          <h2
            className="font-display font-bold leading-none text-foreground"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 6rem)' }}
          >
            Escritos
          </h2>
        </div>

        {/* Tarjetas */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {writings.map(writing => (
            <WritingCard key={writing.slug} writing={writing} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline" size="lg" className="font-display">
            <Link to="/escritos">Ver todos los escritos</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
