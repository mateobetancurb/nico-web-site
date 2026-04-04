export function HomeIntro() {
  return (
    <section className="bg-surface px-8 py-24">
      <div className="mx-auto max-w-7xl flex-col items-center gap-20">
        <div className="space-y-8">
          <span className="font-label text-sm tracking-widest text-primary uppercase">
            Cómo trabajo
          </span>
          <h2 className="font-headline text-4xl leading-tight font-bold text-primary italic md:text-5xl">
            La organización como sistema de personas.
          </h2>
          <p className="font-body text-lg leading-relaxed text-on-surface-variant">
            Escucho a dirección y equipos, traduzco lo que ocurre en el día a día en datos y
            hipótesis útiles, y diseño intervenciones que mejoran el clima, la cooperación y el
            bienestar sin perder de vista los resultados.
          </p>
          <div className="border-l-2 border-tertiary-container pl-6">
            <p className="font-headline text-2xl text-primary italic">
              &ldquo;Ninguna estrategia resiste una cultura que la contradice.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
