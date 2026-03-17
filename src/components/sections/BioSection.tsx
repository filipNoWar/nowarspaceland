export function BioSection() {
  return (
    <section id="bio" className="pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Imagen */}
          <div className="flex justify-center lg:justify-start">
            <div className="glass relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl">
              {/* Placeholder hasta que Filip suba su foto a /public/images/bio/ */}
              <div className="flex h-full w-full items-center justify-center bg-muted/30">
                <span className="font-display text-5xl font-bold text-muted-foreground/30">FN</span>
              </div>
            </div>
          </div>

          {/* Texto */}
          <div className="flex flex-col justify-center">
            <h1
              className="mb-6 font-display font-bold leading-[1.05] text-foreground"
              style={{ fontSize: 'clamp(3rem, 6vw, 7rem)' }}
            >
              Filip Nowar
            </h1>

            <div className="space-y-5 font-body text-lg leading-relaxed text-muted-foreground">
              <p>
                Artista multidisciplinar. Escritor, músico, fotógrafo y diseñador.
                Basado en Cali, Colombia.
              </p>
              <p>
                Este espacio reúne lo que creo — escritos que nacen de la observación,
                música que nace del silencio, imágenes que capturan lo que las palabras no alcanzan.
              </p>
              <p>
                Cada obra es un intento de encontrar forma en lo que se siente sin nombre.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
