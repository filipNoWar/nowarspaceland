import { SiteFooter } from '@/components/layout/SiteFooter'

export default function DisenosPage() {
  return (
    <main className="flex min-h-screen flex-col pt-28">
      <div className="mx-auto flex max-w-7xl flex-1 items-center px-6 lg:px-10 py-20">
        <div>
          <h1
            className="mb-4 font-display font-bold leading-none text-foreground/20"
            style={{ fontSize: 'clamp(3rem, 8vw, 10rem)' }}
          >
            Diseños
          </h1>
          <p className="text-lg text-muted-foreground">Próximamente.</p>
        </div>
      </div>
      <SiteFooter />
    </main>
  )
}
