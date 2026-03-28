export function HomeSpecializations() {
  return (
    <section className="bg-surface-container-low px-8 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <h2 className="mb-4 font-headline text-4xl font-bold text-primary">
            Psicología organizacional
          </h2>
          <p className="font-body text-on-surface-variant">
            Tres áreas de intervención para fortalecer cómo trabajan en equipo.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-stretch">
          <div className="flex h-full min-h-[400px] flex-col rounded-xl bg-surface-container-lowest p-11 transition-transform duration-300 hover:-translate-y-2">
            <div className="flex flex-1 flex-col">
              <span className="material-symbols-outlined mb-6 text-4xl text-primary" aria-hidden>
                corporate_fare
              </span>
              <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
                Clima y cultura
              </h3>
              <p className="font-body leading-relaxed text-on-surface-variant">
                Diagnóstico del ambiente laboral, alineación de valores con la práctica cotidiana y
                acciones para mejorar la confianza y la comunicación en la organización.
              </p>
            </div>
            <div className="mt-auto flex justify-end pt-6">
              <a
                href="#services"
                className="inline-flex min-h-11 items-center gap-2 rounded-md font-label font-bold text-primary transition-all hover:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Saber más{" "}
                <span className="material-symbols-outlined" aria-hidden>
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
          <div className="flex h-full min-h-[400px] flex-col rounded-xl bg-surface-container-lowest p-11 transition-transform duration-300 hover:-translate-y-2">
            <div className="flex flex-1 flex-col">
              <span className="material-symbols-outlined mb-6 text-4xl text-primary" aria-hidden>
                groups
              </span>
              <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
                Equipos y liderazgo
              </h3>
              <p className="font-body leading-relaxed text-on-surface-variant">
                Facilitación, talleres y acompañamiento a mandos intermedios y equipos para
                clarificar roles, resolver fricciones y tomar decisiones con más criterio humano.
              </p>
            </div>
            <div className="mt-auto flex justify-end pt-6">
              <a
                href="#services"
                className="inline-flex min-h-11 items-center gap-2 rounded-md font-label font-bold text-primary transition-all hover:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Saber más{" "}
                <span className="material-symbols-outlined" aria-hidden>
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
          <div className="flex h-full min-h-[400px] flex-col rounded-xl bg-surface-container-lowest p-11 transition-transform duration-300 hover:-translate-y-2">
            <div className="flex flex-1 flex-col">
              <span className="material-symbols-outlined mb-6 text-4xl text-primary" aria-hidden>
                psychology
              </span>
              <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
                Bienestar y riesgos psicosociales
              </h3>
              <p className="font-body leading-relaxed text-on-surface-variant">
                Prevención y abordaje de la carga mental, el estrés y el desgaste, con enfoque
                ético y respetuoso con la normativa y las buenas prácticas en salud laboral.
              </p>
            </div>
            <div className="mt-auto flex justify-end pt-6">
              <a
                href="#services"
                className="inline-flex min-h-11 items-center gap-2 rounded-md font-label font-bold text-primary transition-all hover:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Saber más{" "}
                <span className="material-symbols-outlined" aria-hidden>
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
