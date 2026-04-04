import { WHATSAPP_PHONE_E164_DIGITS } from "@/config/contact";

export function ServicesSections() {
  function proposalWhatsappHref(packageName: string): string {
    const base = `https://wa.me/${WHATSAPP_PHONE_E164_DIGITS}`;
    const message = `Hola Nicolás, me gustaría recibir más información sobre tus servicios ${packageName}`;
    const params = new URLSearchParams({ text: message });
    return `${base}?${params.toString()}`;
  }

  return (
    <div
      id="services"
      className="scroll-mt-28 bg-background pt-24 pb-24 font-body text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed"
    >
      <div className="mx-auto max-w-7xl px-8">
        <header className="mx-auto mb-24 text-center">
          <h2 className="mb-6 font-headline text-5xl tracking-tight text-primary md:text-7xl">
            Cultura y equipos <br />
            <span className="italic">que sostienen el negocio</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-on-surface-variant">
            Servicios de psicología organizacional para dirección y RR. HH.: diagnóstico, talleres,
            acompañamiento a equipos y bienestar laboral con enfoque práctico y medible.
          </p>
        </header>

        <section className="mb-40">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative lg:col-span-7">
              <div className="aspect-[4/5] overflow-hidden rounded-xl shadow-sm">
                <img
                  alt="Espacio de trabajo con equipo colaborando"
                  className="h-full w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHcLWYqCkI5PHqUccVrcUSToeftT5UXwhLfo0BxZHX8hxnOnwvS4bYNC-19Yrwp0GEkHivvGq78iXN0tJbwJAJFFe0GNJ5RI8Z-4qcZVOvcWCNMHHrayCRz7eiWz8YMSYRwois3yftgvDwDvJkI6WqSTvefBPGaKZCU4h9dIdhmD2n4kSglV27VTEJShmhJR8O28PYEEJSsAM_rvThGJ2lCx4TksKiKwygTzOHPdZJsKeINwSIOeAnKswKb4xgqZdZlVM-14z88ULJ"
                />
              </div>
              <div className="absolute -right-12 -bottom-12 z-10 hidden h-64 w-64 rounded-xl bg-secondary-container p-8 shadow-lg lg:block">
                <span
                  className="material-symbols-outlined mb-4 text-4xl text-secondary"
                  aria-hidden
                >
                  analytics
                </span>
                <p className="font-headline text-xl text-on-secondary-container italic">
                  De la intuición a criterios compartidos para actuar.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-12">
              <span className="mb-4 block font-label text-xs font-bold tracking-widest text-tertiary uppercase">
                Diagnóstico
              </span>
              <h3 className="mb-6 font-headline text-4xl text-on-surface">
                Clima y cultura organizacional
              </h3>
              <p className="mb-8 leading-relaxed text-on-surface-variant">
                Entrevistas, grupos focales y, cuando encaja, encuestas para mapear clima,
                alineación y puntos de fricción. Recibes un informe con hallazgos priorizados y
                líneas de acción negociadas con dirección.
              </p>
              <div className="mb-10 space-y-6">
                <div className="flex gap-4">
                  <div className="h-10 w-1 bg-tertiary-container" />
                  <div>
                    <h4 className="font-bold text-on-surface">Para quién es</h4>
                    <p className="text-sm text-on-surface-variant">
                      Organizaciones en cambio, crecimiento o tensiones recurrentes entre áreas o
                      mandos.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-10 w-1 bg-tertiary-container" />
                  <div>
                    <h4 className="font-bold text-on-surface">Qué recibes</h4>
                    <p className="text-sm text-on-surface-variant">
                      Síntesis ejecutiva, conclusiones y propuesta de intervenciones (talleres,
                      seguimiento, políticas) acordes al presupuesto y calendario.
                    </p>
                  </div>
                </div>
              </div>
              <a
                href="#contact"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-8 py-3 font-label font-bold text-on-primary transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Consultar diagnóstico
                <span
                  className="material-symbols-outlined transition-transform group-hover:translate-x-1"
                  aria-hidden
                >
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
                  Equipos en acción
                </span>
                <h3 className="mb-6 font-headline text-4xl text-on-surface">
                  Talleres y dinámicas de equipo
                </h3>
                <p className="mb-8 leading-relaxed text-on-surface-variant">
                  Sesiones presenciales u online para mejorar comunicación, feedback, resolución de
                  conflictos o alineación tras fusiones y reestructuraciones. Cada diseño parte de
                  tus objetivos y del diagnóstico previo cuando existe.
                </p>
                <div className="mb-8 rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-8 shadow-sm">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="mb-2 flex items-center gap-2 font-bold text-primary">
                        <span className="material-symbols-outlined text-sm" aria-hidden>
                          forum
                        </span>
                        Diálogo
                      </h4>
                      <p className="text-sm text-on-surface-variant">
                        Normas claras de participación para que todos puedan aportar sin miedo al
                        juicio inmediato.
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-2 flex items-center gap-2 font-bold text-primary">
                        <span className="material-symbols-outlined text-sm" aria-hidden>
                          task_alt
                        </span>
                        Compromisos
                      </h4>
                      <p className="text-sm text-on-surface-variant">
                        Cierre con acuerdos observables y, si procede, seguimiento en semanas
                        posteriores según lo pactado.
                      </p>
                    </div>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center rounded-full bg-secondary px-8 py-3 font-label font-bold text-on-secondary transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Solicitar propuesta de taller
                </a>
              </div>
              <div className="order-1 lg:order-2">
                <div className="aspect-video overflow-hidden rounded-xl transition-transform duration-700 hover:rotate-0 lg:aspect-square lg:-rotate-2">
                  <img
                    alt="Sesión de trabajo en grupo alrededor de una mesa"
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
            <h3 className="mb-4 font-headline text-4xl text-on-surface">
              Liderazgo y bienestar laboral
            </h3>
            <p className="mx-auto max-w-xl text-on-surface-variant italic">
              Refuerzo de capacidades directivas y cuidado de la salud mental en el trabajo, en
              coherencia con la normativa y la cultura de tu empresa.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-10 transition-colors hover:bg-surface-bright md:col-span-2">
              <div>
                <div className="mb-12 flex items-start justify-between">
                  <h4 className="font-headline text-3xl text-primary">
                    Acompañamiento a liderazgo
                  </h4>
                  <span
                    className="material-symbols-outlined text-4xl text-tertiary-dim"
                    aria-hidden
                  >
                    supervisor_account
                  </span>
                </div>
                <p className="mb-8 max-w-md text-on-surface-variant">
                  Espacios regulares con mandos intermedios o alta dirección para trabajar estilo de
                  gestión, escucha, límites saludables y conversaciones difíciles con equipos.
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <span className="font-label text-sm tracking-widest text-tertiary uppercase">
                  Modalidad a acordar
                </span>
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center gap-1 rounded-md font-bold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Más información{" "}
                  <span className="material-symbols-outlined text-sm" aria-hidden>
                    north_east
                  </span>
                </a>
              </div>
            </div>
            <div className="flex flex-col rounded-xl bg-primary p-10 text-on-primary">
              <span className="material-symbols-outlined mb-6" aria-hidden>
                health_and_safety
              </span>
              <h4 className="mb-4 font-headline text-2xl">Riesgos psicosociales</h4>
              <p className="mb-8 text-sm leading-relaxed text-on-primary">
                Apoyo para identificar factores de riesgo psicosocial y priorizar medidas
                preventivas y de mejora, en coordinación con prevención y RR. HH.
              </p>
              <a
                href="#contact"
                className="mt-auto inline-flex min-h-11 items-center justify-center rounded-full bg-primary-container px-4 py-2 text-center text-sm font-bold text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-fixed"
              >
                Consultar alcance
              </a>
            </div>
            <div className="flex flex-col rounded-xl bg-secondary-container p-10 md:col-span-1">
              <h4 className="mb-4 font-headline text-2xl text-on-secondary-container">
                Programas de bienestar
              </h4>
              <p className="mb-6 text-sm text-on-secondary-fixed-variant">
                Itinerarios breves sobre gestión del estrés, desconexión y hábitos en el trabajo
                híbrido, adaptados al calendario corporativo.
              </p>
              <img
                alt="Equilibrio y calma en el entorno laboral"
                className="mb-4 h-32 w-full rounded-lg object-cover opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6u4IIwAemtWQ-B9EMYDXJnoyPLtURZQhv_M69EP1iQ9MwFh4JGldf6tLSG-uNG5uFOsgHfkDE7uoPcOeadz9b-YGOfDcxUb3vZjli_mhLoeOOGBJZmQvuPF4giI5ZZRGU8NFeE3lc9M8tAbGA-dDDa5V3gtRlZvrql8U2qQGtFHKOpuAWvRLK6NnINEOAFF839XuSXyZTNzJbJAlcTAx3YDRRPrBH7QXZGVTWGPIRsnHWMGaC0HLZ_sUDzMeR9O5Oc5HFSqkrLbro"
              />
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center text-sm font-bold text-on-secondary-container underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Pedir programa a medida
              </a>
            </div>
            <div className="flex items-center gap-8 rounded-xl bg-surface-container p-10 md:col-span-2">
              <div className="hidden h-40 w-40 shrink-0 overflow-hidden rounded-full sm:block">
                <img
                  alt="Colaboración en oficina"
                  className="h-full w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDm-CIInNctbUn8ZIenjVFRALi5ctAlqL9eJ_EKPqEKDw7RT9sbO2dGoMNEyik1tPBZBNfT4EhC5_5nLZ7gCg1G_bh-psW7YTa_Z9wCeidKDV1FPQ_KRTEomKDrwlwuTstmatfJdjBOkOHRCV-uY6bIMo8VlwdAI7o4dWQLN9eg1UoO-CSdM7GuzPECoQi_cbeH0_jLrbeS4KSsjVjY9xNtNTtETMkes2oB3G0lU7Tm51W1dxqqB44u3ws0lJxhxl2kMAOH7fuo32O"
                />
              </div>
              <div>
                <h4 className="mb-2 font-headline text-2xl text-on-surface">
                  Bienestar corporativo
                </h4>
                <p className="mb-4 text-sm text-on-surface-variant">
                  Paquetes para empresas que quieren ofrecer a sus equipos charlas, espacios de
                  reflexión y recursos prácticos sin perder el foco en productividad sostenible y
                  cuidado mutuo.
                </p>
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center rounded-md font-label text-xs font-bold tracking-tighter text-primary uppercase hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Contacto para empresas
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-32 w-full max-w-7xl">
          <div className="mb-12 text-center">
            <span className="font-label text-xs font-bold tracking-[0.2em] text-primary uppercase">
              Precios orientativos
            </span>
            <h3 className="mt-4 mb-4 font-headline text-4xl text-on-surface">
              Paquetes de consultoria
            </h3>
            <p className="mx-auto max-w-3xl text-on-surface-variant">
              Valores de referencia para ayudarte a presupuestar. El alcance final se ajusta por
              numero de personas, cantidad de sesiones y modalidad (presencial o virtual).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="flex flex-col rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-8">
              <div className="mb-6">
                <h4 className="mb-2 font-headline text-2xl text-on-surface">Intro</h4>
                <p className="font-label text-sm tracking-widest text-primary uppercase">
                  Desde COP $450.000
                </p>
              </div>
              <ul className="mb-8 space-y-3 text-sm text-on-surface-variant">
                <li>1 sesion de diagnostico breve con lider o RR. HH.</li>
                <li>1 sesion de trabajo de hasta 2 horas</li>
                <li>Recomendaciones priorizadas por escrito</li>
              </ul>
              <a
                href={proposalWhatsappHref("Intro")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 font-label font-bold text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Solicitar propuesta económica
              </a>
            </article>

            <article className="flex flex-col rounded-xl border-2 border-primary/30 bg-surface-container p-8 shadow-sm">
              <div className="mb-6">
                <h4 className="mb-2 font-headline text-2xl text-on-surface">Team</h4>
                <p className="font-label text-sm tracking-widest text-primary uppercase">
                  Desde COP $1.200.000
                </p>
              </div>
              <ul className="mb-8 space-y-3 text-sm text-on-surface-variant">
                <li>Diagnostico inicial con entrevistas clave</li>
                <li>2 a 3 sesiones para equipo o mandos intermedios</li>
                <li>Plan de seguimiento con indicadores simples</li>
              </ul>
              <a
                href={proposalWhatsappHref("Team")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 font-label font-bold text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Solicitar propuesta económica
              </a>
            </article>

            <article className="flex flex-col rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-8">
              <div className="mb-6">
                <h4 className="mb-2 font-headline text-2xl text-on-surface">Executive</h4>
                <p className="font-label text-sm tracking-widest text-primary uppercase">
                  Desde COP $2.400.000
                </p>
              </div>
              <ul className="mb-8 space-y-3 text-sm text-on-surface-variant">
                <li>Acompanamiento directivo y sesiones 1:1</li>
                <li>Talleres estrategicos para lideres</li>
                <li>Ruta de intervencion trimestral con retroalimentacion</li>
              </ul>
              <a
                href={proposalWhatsappHref("Executive")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 font-label font-bold text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Solicitar propuesta económica
              </a>
            </article>
          </div>

          <div className="mt-8 rounded-xl bg-surface-container-low p-6">
            <h4 className="mb-3 font-headline text-xl text-on-surface">
              Que puede cambiar el precio
            </h4>
            <ul className="grid grid-cols-1 gap-2 text-sm text-on-surface-variant md:grid-cols-3">
              <li>Tamano del equipo participante</li>
              <li>Numero de sesiones y profundidad del alcance</li>
              <li>Modalidad de trabajo y desplazamientos</li>
            </ul>
          </div>
        </section>

        <section className="mx-auto mt-40 w-full max-w-7xl text-center">
          <div className="relative overflow-hidden rounded-xl bg-tertiary-container p-16">
            <div className="relative z-10">
              <h3 className="mb-6 font-headline text-4xl text-on-tertiary-container">
                ¿No sabes por dónde empezar?
              </h3>
              <p className="mb-10 text-lg text-on-tertiary-fixed-variant">
                Una llamada exploratoria gratuita de unos minutos ayuda a definir el tipo de
                servicio, alcance y siguientes pasos.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center rounded-full bg-primary px-10 py-4 font-label font-bold text-on-primary shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Agendar llamada exploratoria
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center rounded-full border border-primary/10 bg-white/50 px-10 py-4 font-label font-bold text-primary backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Solicitar propuesta económica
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
