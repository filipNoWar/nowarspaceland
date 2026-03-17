import { cn } from '@/lib/utils'

interface WritingSignatureProps {
  html: string
  className?: string
}

export function WritingSignature({ html, className }: WritingSignatureProps) {
  if (!html) return null

  return (
    <div className={cn('mt-12', className)}>
      <hr className="mb-8 border-border/30" />
      <div
        className="prose-escritos font-body italic text-muted-foreground [&_p]:mb-1"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
