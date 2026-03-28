export function ServicesSections() {
  return (
    <div
      id="services"
      className="scroll-mt-28 bg-background pt-24 pb-24 font-body text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed"
    >
      <div className="mx-auto max-w-7xl px-8">
        <header className="mx-auto mb-24 text-center">
          <h2 className="mb-6 font-headline text-5xl tracking-tight text-primary md:text-7xl">
            Nutriendo el <br />
            <span className="italic">paisaje interior</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-on-surface-variant">
            Intervenciones terapéuticas pensadas como un santuario para el pensamiento. Ofrecemos
            experiencia clínica con una mirada editorial de compasión y claridad.
          </p>
        </header>

        <section className="mb-40">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative lg:col-span-7">
              <div className="aspect-[4/5] overflow-hidden rounded-xl shadow-sm">
                <img
                  alt="Consulta iluminada por el sol con plantas y luz suave"
                  className="h-full w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHcLWYqCkI5PHqUccVrcUSToeftT5UXwhLfo0BxZHX8hxnOnwvS4bYNC-19Yrwp0GEkHivvGq78iXN0tJbwJAJFFe0GNJ5RI8Z-4qcZVOvcWCNMHHrayCRz7eiWz8YMSYRwois3yftgvDwDvJkI6WqSTvefBPGaKZCU4h9dIdhmD2n4kSglV27VTEJShmhJR8O28PYEEJSsAM_rvThGJ2lCx4TksKiKwygTzOHPdZJsKeINwSIOeAnKswKb4xgqZdZlVM-14z88ULJ"
                />
              </div>
              <div className="absolute -right-12 -bottom-12 z-10 hidden h-64 w-64 rounded-xl bg-secondary-container p-8 shadow-lg lg:block">
                <span className="material-symbols-outlined mb-4 text-4xl text-secondary">
                  self_improvement
                </span>
                <p className="font-headline text-xl text-on-secondary-container italic">
                  Un espacio para el foco singular y la recuperación personal.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-12">
              <span className="mb-4 block font-label text-xs font-bold tracking-widest text-tertiary uppercase">
                Santuario personal
              </span>
              <h3 className="mb-6 font-headline text-4xl text-on-surface">Terapia individual</h3>
              <p className="mb-8 leading-relaxed text-on-surface-variant">
                Sesiones uno a uno adaptadas a las complejidades de tu historia única. Nos centramos
                en la depresión, la ansiedad y el peso silencioso de las transiciones vitales.
              </p>
              <div className="mb-10 space-y-6">
                <div className="flex gap-4">
                  <div className="h-10 w-1 bg-tertiary-container" />
                  <div>
                    <h4 className="font-bold text-on-surface">Para quién es</h4>
                    <p className="text-sm text-on-surface-variant">
                      Adultos que buscan claridad, regulación emocional o sanación de experiencias
                      pasadas.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-10 w-1 bg-tertiary-container" />
                  <div>
                    <h4 className="font-bold text-on-surface">Qué puedes esperar</h4>
                    <p className="text-sm text-on-surface-variant">
                      Sesiones semanales de 50 minutos centradas en la exploración basada en la
                      evidencia y herramientas prácticas de afrontamiento.
                    </p>
                  </div>
                </div>
              </div>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 font-label font-bold text-on-primary transition-all hover:opacity-90"
              >
                Consultar terapia individual
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="mb-40 bg-surface-container-low py-24">
          <div className="mx-auto max-w-7xl px-8">
            <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
              <div className="order-2 lg:order-1">
                <span className="mb-4 block font-label text-xs font-bold tracking-widest text-secondary uppercase">
                  Equilibrio compartido
                </span>
                <h3 className="mb-6 font-headline text-4xl text-on-surface">Terapia de pareja</h3>
                <p className="mb-8 leading-relaxed text-on-surface-variant">
                  Restaurar el puente de la comunicación. Ayudamos a las parejas a desmontar
                  patrones de conflicto para construir una nueva base de intimidad y respeto mutuo.
                </p>
                <div className="mb-8 rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-8 shadow-sm">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="mb-2 flex items-center gap-2 font-bold text-primary">
                        <span className="material-symbols-outlined text-sm">favorite</span>
                        Conexión
                      </h4>
                      <p className="text-sm text-on-surface-variant">
                        Profundizar los vínculos emocionales y la intimidad física mediante el
                        diálogo guiado.
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-2 flex items-center gap-2 font-bold text-primary">
                        <span className="material-symbols-outlined text-sm">forum</span>
                        Diálogo
                      </h4>
                      <p className="text-sm text-on-surface-variant">
                        Aprender a decir tu verdad sin levantar barreras defensivas.
                      </p>
                    </div>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-block rounded-full bg-secondary px-8 py-3 font-label font-bold text-on-secondary transition-all hover:opacity-90"
                >
                  Saber más sobre terapia de pareja
                </a>
              </div>
              <div className="order-1 lg:order-2">
                <div className="aspect-video overflow-hidden rounded-xl transition-transform duration-700 hover:rotate-0 lg:aspect-square lg:-rotate-2">
                  <img
                    alt="Dos tazas de té sobre una mesa de madera"
                    className="h-full w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQUG1JjuXbxJOZ56alrTvS4pl_UCTvWqYOkrGXTmG_9KPJGLVFGshfKI7iTZDiCa-Wg6MjLG3EIxDE5FqENB-M8N4Te-K5qw4_5PIM4ZyBP-ScZz6_3OzAdJAGXQ7juQHxDW4WysOGFngWDvuzwJE5xwwrbAy2XCwXDXd-pK2uyNMVb7NkOf-6fGgO5G8eeB-2KtSv7k0DGrf88BrAP2TO1E1jxKkJb4mk-iFqX0wIVg2AES1yAULNA7pdkoVEd8lDMOe9onrzVaij"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-16 text-center">
            <h3 className="mb-4 font-headline text-4xl text-on-surface">Grupos terapéuticos</h3>
            <p className="mx-auto max-w-xl text-on-surface-variant italic">
              Sanar no es un esfuerzo solitario. Únete a una comunidad cuidada de experiencia
              compartida.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-10 transition-colors hover:bg-surface-bright md:col-span-2">
              <div>
                <div className="mb-12 flex items-start justify-between">
                  <h4 className="font-headline text-3xl text-primary">El círculo de la resiliencia</h4>
                  <span className="material-symbols-outlined text-4xl text-tertiary-dim">
                    groups
                  </span>
                </div>
                <p className="mb-8 max-w-md text-on-surface-variant">
                  Un encuentro semanal para quienes atraviesan el duelo y la pérdida. Encuentra
                  consuelo en un vocabulario compartido de sanación entre personas que comprenden
                  el peso de tu camino.
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <span className="font-label text-sm tracking-widest text-tertiary uppercase">
                  Próxima cohorte: 12 oct
                </span>
                <a
                  href="#contact"
                  className="flex items-center gap-1 font-bold text-primary hover:underline"
                >
                  Unirse al círculo{" "}
                  <span className="material-symbols-outlined text-sm">north_east</span>
                </a>
              </div>
            </div>
            <div className="flex flex-col rounded-xl bg-primary p-10 text-on-primary">
              <span className="material-symbols-outlined mb-6">mindfulness</span>
              <h4 className="mb-4 font-headline text-2xl">Presencia consciente</h4>
              <p className="mb-8 text-sm leading-relaxed text-primary-fixed-dim">
                Una intensiva de 8 semanas centrada en técnicas de anclaje para la ansiedad crónica
                y los retos del procesamiento sensorial.
              </p>
              <button
                type="button"
                className="mt-auto rounded-full bg-primary-container py-2 text-sm font-bold text-on-primary-container"
              >
                Solo lista de espera
              </button>
            </div>
            <div className="flex flex-col rounded-xl bg-secondary-container p-10 md:col-span-1">
              <h4 className="mb-4 font-headline text-2xl text-on-secondary-container">
                Crianza en transición
              </h4>
              <p className="mb-6 text-sm text-on-secondary-fixed-variant">
                Apoyo para padres y madres que atraviesan un divorcio o cambios importantes en la
                familia.
              </p>
              <img
                alt="Piedras equilibradas junto al agua"
                className="mb-4 h-32 w-full rounded-lg object-cover opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6u4IIwAemtWQ-B9EMYDXJnoyPLtURZQhv_M69EP1iQ9MwFh4JGldf6tLSG-uNG5uFOsgHfkDE7uoPcOeadz9b-YGOfDcxUb3vZjli_mhLoeOOGBJZmQvuPF4giI5ZZRGU8NFeE3lc9M8tAbGA-dDDa5V3gtRlZvrql8U2qQGtFHKOpuAWvRLK6NnINEOAFF839XuSXyZTNzJbJAlcTAx3YDRRPrBH7QXZGVTWGPIRsnHWMGaC0HLZ_sUDzMeR9O5Oc5HFSqkrLbro"
              />
              <a
                href="#contact"
                className="text-sm font-bold text-on-secondary-container underline underline-offset-4"
              >
                Detalles y fechas
              </a>
            </div>
            <div className="flex items-center gap-8 rounded-xl bg-surface-container p-10 md:col-span-2">
              <div className="hidden h-40 w-40 shrink-0 overflow-hidden rounded-full sm:block">
                <img
                  alt="Ondas suaves en el agua"
                  className="h-full w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDm-CIInNctbUn8ZIenjVFRALi5ctAlqL9eJ_EKPqEKDw7RT9sbO2dGoMNEyik1tPBZBNfT4EhC5_5nLZ7gCg1G_bh-psW7YTa_Z9wCeidKDV1FPQ_KRTEomKDrwlwuTstmatfJdjBOkOHRCV-uY6bIMo8VlwdAI7o4dWQLN9eg1UoO-CSdM7GuzPECoQi_cbeH0_jLrbeS4KSsjVjY9xNtNTtETMkes2oB3G0lU7Tm51W1dxqqB44u3ws0lJxhxl2kMAOH7fuo32O"
                />
              </div>
              <div>
                <h4 className="mb-2 font-headline text-2xl text-on-surface">Bienestar corporativo</h4>
                <p className="mb-4 text-sm text-on-surface-variant">
                  Talleres de salud mental a medida para equipos editoriales y creativos. Abordamos
                  el agotamiento y las presiones particulares del sector creativo.
                </p>
                <a
                  href="#contact"
                  className="font-label text-xs font-bold tracking-tighter text-primary uppercase hover:opacity-70"
                >
                  Contacto para equipos
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-40 max-w-4xl px-8 text-center">
          <div className="relative overflow-hidden rounded-xl bg-tertiary-container p-16">
            <div className="relative z-10">
              <h3 className="mb-6 font-headline text-4xl text-on-tertiary-container">
                ¿No sabes por dónde empezar?
              </h3>
              <p className="mb-10 text-lg text-on-tertiary-fixed-variant">
                Ofrecemos una consulta inicial gratuita de 15 minutos para ayudarte a encontrar el
                camino adecuado según tus necesidades.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="rounded-full bg-primary px-10 py-4 font-label font-bold text-on-primary shadow-lg"
                >
                  Agendar llamada de descubrimiento
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-primary/10 bg-white/50 px-10 py-4 font-label font-bold text-primary backdrop-blur"
                >
                  Ver tarifas
                </a>
              </div>
            </div>
            <div className="absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5" />
          </div>
        </section>
      </div>
    </div>
  );
}
