import { contactFaq } from "@/components/contact/data";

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
              Hablemos de <span className="text-primary italic">tu organización</span>.
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-on-surface-variant">
              Si representas a una empresa, a RR. HH. o a un equipo con necesidad de apoyo
              psicológico-organizacional, escríbeme. También atiendo consultas de colegas que buscan
              orientación sobre intervención en el trabajo.
            </p>
            <p className="mt-4 max-w-2xl text-sm text-on-surface-variant">
              ¿Necesitas una propuesta personalizada? Comparte tamano de equipo, objetivos y tiempos
              esperados para prepararla a medida.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl">
          <div className="space-y-12">
            <div className="group relative">
              <div className="absolute -inset-4 -z-10 rounded-xl bg-primary-container/10 blur-xl transition-all group-hover:bg-primary-container/20" />
              <div className="space-y-8 rounded-xl bg-surface-container-lowest p-8">
                <h3 className="border-l-4 border-tertiary-container pl-4 font-headline text-2xl text-primary">
                  Contacto directo
                </h3>
                <p className="text-sm text-on-surface-variant">
                  Utiliza estos datos para contactarme.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                      <span className="material-symbols-outlined" aria-hidden>
                        mail
                      </span>
                    </div>
                    <div>
                      <p className="mb-1 font-label text-xs tracking-widest text-on-surface-variant uppercase">
                        Correo
                      </p>
                      <a
                        className="inline-flex min-h-11 items-center text-lg font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        href="mailto:contacto@ejemplo.com"
                      >
                        nicolasbetancur@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                      <span className="material-symbols-outlined" aria-hidden>
                        call
                      </span>
                    </div>
                    <div>
                      <p className="mb-1 font-label text-xs tracking-widest text-on-surface-variant uppercase">
                        Teléfono
                      </p>
                      <p className="text-lg font-medium">+57 317 823 57 30</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
                      <span className="material-symbols-outlined" aria-hidden>
                        location_on
                      </span>
                    </div>
                    <div>
                      <p className="mb-1 font-label text-xs tracking-widest text-on-surface-variant uppercase">
                        Ubicación
                      </p>
                      <p className="text-lg leading-relaxed font-medium">
                        Medellín, Colombia
                        <br />
                        (Consultas presenciales o virtuales según acuerdo)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-xl shadow-2xl shadow-on-surface/5">
              <img
                alt="Espacio de reuniones profesional"
                className="h-full w-full object-cover grayscale-[20%] transition-all duration-700 hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKvn9cQTYp_yUKc9Pfhdrcy1mAMsheD61ZyL9zlG9afM123uVjVPEVa8N_zDc1Tn2lO-Tkl4lrfK2eypYw6e-vP7uQRzhNK4LP0vOQLh8NHI7ovxkCtOW8yobNe59JpM5KR3h0zV89BHBKZG5hfIg8HH5_poOKZfXQzEz346yZ1d9LF0LG0Z8_wB0tRnGlL76ziUyUH1swHtMx9mSdzHWwQBIqVun0jmBixbxAhOl5Q4QI1O5yNvOYjokhozSWuJqEzz3OhV9WcSNX"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
          </div>
        </div>
        <section className="mt-32">
          <div className="mb-16 text-center">
            <span className="font-label text-xs font-bold tracking-[0.2em] text-primary uppercase">
              {contactFaq.eyebrow}
            </span>
            <h3 className="mt-4 font-headline text-4xl">{contactFaq.title}</h3>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {contactFaq.items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg"
              >
                <h4 className="mb-4 font-headline text-xl text-on-surface">{item.question}</h4>
                <p className="leading-relaxed text-on-surface-variant">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
