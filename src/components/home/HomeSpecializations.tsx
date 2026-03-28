export function HomeSpecializations() {
  return (
    <section className="bg-surface-container-low px-8 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <h2 className="mb-4 font-headline text-4xl font-bold text-primary">
            Especialidades clínicas
          </h2>
          <p className="font-body text-on-surface-variant">
            Tres pilares de apoyo adaptados a tu situación única.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex min-h-[400px] flex-col justify-between rounded-xl bg-surface-container-lowest p-11 transition-transform duration-300 hover:-translate-y-2">
            <div>
              <span className="material-symbols-outlined mb-6 text-4xl text-primary">person</span>
              <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
                Terapia individual
              </h3>
              <p className="font-body leading-relaxed text-on-surface-variant">
                Sesiones personalizadas centradas en la ansiedad, la depresión y el crecimiento
                personal en un entorno seguro.
              </p>
            </div>
            <div className="flex justify-end">
              <a
                href="#services"
                className="flex items-center gap-2 font-label font-bold text-primary transition-all hover:gap-4"
              >
                Saber más <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </div>
          <div className="flex min-h-[400px] flex-col justify-between rounded-xl bg-surface-container-lowest p-11 transition-transform duration-300 hover:-translate-y-2 md:mt-12">
            <div>
              <span className="material-symbols-outlined mb-6 text-4xl text-primary">favorite</span>
              <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
                Terapia de pareja
              </h3>
              <p className="font-body leading-relaxed text-on-surface-variant">
                Reavivar la conexión y mejorar la comunicación mediante mediación empática y
                comprensión mutua.
              </p>
            </div>
            <div className="flex justify-end">
              <a
                href="#services"
                className="flex items-center gap-2 font-label font-bold text-primary transition-all hover:gap-4"
              >
                Saber más <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </div>
          <div className="flex min-h-[400px] flex-col justify-between rounded-xl bg-surface-container-lowest p-11 transition-transform duration-300 hover:-translate-y-2">
            <div>
              <span className="material-symbols-outlined mb-6 text-4xl text-primary">groups</span>
              <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
                Terapia grupal
              </h3>
              <p className="font-body leading-relaxed text-on-surface-variant">
                Encontrar fuerza en experiencias compartidas y sanación colectiva dentro de una
                comunidad de apoyo cuidada.
              </p>
            </div>
            <div className="flex justify-end">
              <a
                href="#services"
                className="flex items-center gap-2 font-label font-bold text-primary transition-all hover:gap-4"
              >
                Saber más <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
