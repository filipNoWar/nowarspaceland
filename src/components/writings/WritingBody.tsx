import { cn } from '@/lib/utils'

interface WritingBodyProps {
  html: string
  className?: string
}

export function WritingBody({ html, className }: WritingBodyProps) {
  return (
    <div
      className={cn('writing-body prose-escritos font-body text-foreground', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
