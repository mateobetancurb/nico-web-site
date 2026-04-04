import { BadgeCheck } from "lucide-react";

export function HomeIntro() {
  return (
    <section id="home-intro" className="scroll-mt-28 bg-background px-8 py-24 text-on-surface">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-xl shadow-2xl">
              <img
                alt="Foto de Nicolás Betancur"
                className="h-full w-full object-cover"
                src="/photos/nico.webp"
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 -z-10 h-48 w-48 rounded-full bg-tertiary-container/40 blur-3xl" />
          </div>
          <div className="lg:col-span-7 lg:pl-12">
            <span className="mb-4 block font-label text-sm tracking-widest text-primary uppercase">
              Psicólogo organizacional
            </span>
            <h2 className="mb-8 font-serif text-5xl leading-tight font-bold tracking-tight text-on-surface lg:text-7xl">
              Nicolás <br />
              <span className="text-primary italic">Betancur</span>
            </h2>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-on-surface-variant">
              Soy psicólogo enfocado en psicología organizacional: ayudo a empresas y equipos a
              entender mejor lo que pasa entre personas en el trabajo y a actuar con criterio —
              desde el diagnóstico hasta el seguimiento de los cambios.
            </p>
            <div className="flex items-center gap-4 text-primary">
              <BadgeCheck className="size-6 fill-current" aria-hidden />
              <span className="font-label font-medium tracking-wide">
                Especialización en psicología organizacional
              </span>
            </div>
          </div>
        </div>
        <div className="mt-24 space-y-8">
          <span className="font-label text-sm tracking-widest text-primary uppercase">
            Cómo trabajo
          </span>
          <h3 className="font-headline text-4xl leading-tight font-bold text-primary italic md:text-5xl">
            La organización como sistema de personas.
          </h3>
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
