export function HomeCta() {
  return (
    <section className="bg-surface px-8 py-24">
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-[2rem] bg-primary p-12 text-center md:p-20">
        <div className="editorial-gradient absolute inset-0 opacity-10" />
        <div className="relative z-10">
          <h2 className="mb-8 font-headline text-4xl font-bold text-on-primary italic md:text-5xl">
            ¿Quieres dar un paso concreto en cultura y equipos?
          </h2>
          <p className="mx-auto mb-12 max-w-xl font-body text-lg text-on-primary">
            Una primera conversación sirve para entender el contexto, las prioridades y si hay
            compatibilidad. Sin compromiso.
          </p>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center rounded-full bg-secondary-container px-10 py-4 font-label text-xl font-bold text-on-secondary-container transition-all hover:bg-secondary-fixed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary"
          >
            Solicitar contacto
          </a>
        </div>
      </div>
    </section>
  );
}
