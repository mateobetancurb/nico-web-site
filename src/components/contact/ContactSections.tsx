export function ContactSections() {
  return (
    <div
      id="contact"
      className="scroll-mt-28 bg-background px-6 pt-24 pb-24 font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <section className="mb-20">
          <div className="max-w-3xl">
            <h2 className="mb-6 font-headline text-5xl leading-tight font-bold tracking-tight text-on-surface md:text-6xl">
              Comienza tu <span className="text-primary italic">regreso suave</span> a ti.
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-on-surface-variant">
              Tengas dudas sobre el proceso terapéutico o quieras reservar tu primera sesión,
              estoy aquí para ofrecerte un espacio seguro y libre de juicio en tu camino.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
          <div className="rounded-xl bg-surface-container-low p-10 md:col-span-7 md:p-14">
            <h3 className="mb-10 font-headline text-3xl text-primary">Formulario de consulta</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                    Nombre completo
                  </label>
                  <input
                    className="w-full rounded-lg border-none bg-surface-container-highest p-4 transition-all focus:ring-2 focus:ring-primary/20"
                    placeholder="Escribe tu nombre"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                    Correo electrónico
                  </label>
                  <input
                    className="w-full rounded-lg border-none bg-surface-container-highest p-4 transition-all focus:ring-2 focus:ring-primary/20"
                    placeholder="correo@ejemplo.com"
                    type="email"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                  ¿En qué puedo ayudarte?
                </label>
                <div className="flex flex-wrap gap-3 py-2">
                  <button
                    type="button"
                    className="rounded-full bg-secondary-container px-5 py-2 text-sm font-medium text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    Terapia individual
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-secondary-container px-5 py-2 text-sm font-medium text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    Terapia de pareja
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-secondary-container px-5 py-2 text-sm font-medium text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    Consulta clínica
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                  Asunto
                </label>
                <input
                  className="w-full rounded-lg border-none bg-surface-container-highest p-4 transition-all focus:ring-2 focus:ring-primary/20"
                  placeholder="¿De qué se trata?"
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                  Tu mensaje
                </label>
                <textarea
                  className="w-full rounded-lg border-none bg-surface-container-highest p-4 transition-all focus:ring-2 focus:ring-primary/20"
                  placeholder="Comparte lo que te resulte cómodo, tanto como quieras..."
                  rows={5}
                />
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-10 py-4 font-label font-bold tracking-wide text-on-primary transition-transform hover:scale-[0.98] md:w-auto"
                >
                  Enviar mensaje
                  <span className="material-symbols-outlined text-xl">send</span>
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-12 md:col-span-5">
            <div className="group relative">
              <div className="absolute -inset-4 -z-10 rounded-xl bg-primary-container/10 blur-xl transition-all group-hover:bg-primary-container/20" />
              <div className="space-y-8 rounded-xl bg-surface-container-lowest p-8">
                <h3 className="border-l-4 border-tertiary-container pl-4 font-headline text-2xl text-primary">
                  Contacto directo
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <p className="mb-1 font-label text-xs tracking-widest text-on-surface-variant uppercase">
                        Correo
                      </p>
                      <a
                        className="text-lg font-medium transition-colors hover:text-primary"
                        href="mailto:hello@sereneeditorial.com"
                      >
                        hello@sereneeditorial.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <p className="mb-1 font-label text-xs tracking-widest text-on-surface-variant uppercase">
                        Teléfono
                      </p>
                      <p className="text-lg font-medium">+1 (555) 234-8901</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <p className="mb-1 font-label text-xs tracking-widest text-on-surface-variant uppercase">
                        Consultorio
                      </p>
                      <p className="text-lg leading-relaxed font-medium">
                        42nd Haven St., Suite 400
                        <br />
                        Portland, OR 97201
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-xl shadow-2xl shadow-on-surface/5">
              <img
                alt="Consulta minimalista con luz natural"
                className="h-full w-full object-cover grayscale-[20%] transition-all duration-700 hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKvn9cQTYp_yUKc9Pfhdrcy1mAMsheD61ZyL9zlG9afM123uVjVPEVa8N_zDc1Tn2lO-Tkl4lrfK2eypYw6e-vP7uQRzhNK4LP0vOQLh8NHI7ovxkCtOW8yobNe59JpM5KR3h0zV89BHBKZG5hfIg8HH5_poOKZfXQzEz346yZ1d9LF9LG0Z8_wB0tRnGlL76ziUyUH1swHtMx9mSdzHWwQBIqVun0jmBixbxAhOl5Q4QI1O5yNvOYjokhozSWuJqEzz3OhV9WcSNX"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>

            <div className="rounded-xl bg-tertiary-container/30 p-8">
              <h4 className="mb-3 flex items-center gap-2 font-headline text-lg">
                <span className="material-symbols-outlined text-tertiary">security</span>
                Nota sobre confidencialidad
              </h4>
              <p className="text-sm leading-relaxed text-on-tertiary-container">
                Las comunicaciones por este formulario van cifradas. Aun así, evita compartir
                información clínica sensible hasta que activemos un canal seguro de cliente.
              </p>
            </div>
          </div>
        </div>

        <section className="mt-32">
          <div className="mb-16 text-center">
            <span className="font-label text-xs font-bold tracking-[0.2em] text-primary uppercase">
              Claridad y calma
            </span>
            <h3 className="mt-4 font-headline text-4xl">Preguntas frecuentes</h3>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                ¿Qué ocurre en la primera sesión?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Nuestro primer encuentro es una sesión de valoración: una exploración respetuosa de
                tu historia y de lo que te trae hoy. Hablamos de tus objetivos y comprobamos si mi
                enfoque encaja con lo que necesitas.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                ¿Cuánto duran las sesiones?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Las sesiones individuales estándar son de 50 minutos. Lo llamamos la &quot;hora
                terapéutica&quot;: tiempo de trabajo profundo con margen para integrar después.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                ¿Aceptas seguros médicos?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Trabajo fuera de la red de aseguradoras. Puedo facilitarte facturas detalladas
                (&quot;superbills&quot;) para que las presentes a tu seguro y valoren el reembolso
                según tu póliza.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                ¿La terapia es confidencial?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Por supuesto. La privacidad es la base de la sanación. Tu información está protegida
                por ley, con excepciones concretas relacionadas con la seguridad, que revisaremos con
                detalle en la primera sesión.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
