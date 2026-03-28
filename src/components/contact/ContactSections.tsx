import { useState } from "react";
import type { FormEvent } from "react";

type ContactFormData = {
  fullName: string;
  email: string;
  topic: string;
  subject: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const topicOptions = [
  "Diagnóstico organizacional",
  "Talleres",
  "Acompañamiento a equipos",
  "Otro",
];

const initialFormData: ContactFormData = {
  fullName: "",
  email: "",
  topic: "",
  subject: "",
  message: "",
};

export function ContactSections() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitMessage, setSubmitMessage] = useState("");

  function validate(nextData: ContactFormData): ContactFormErrors {
    const nextErrors: ContactFormErrors = {};

    if (!nextData.fullName.trim()) {
      nextErrors.fullName = "Please provide your full name.";
    }

    if (!nextData.email.trim()) {
      nextErrors.email = "Please provide your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!nextData.topic.trim()) {
      nextErrors.topic = "Please choose a consultation topic.";
    }

    if (!nextData.subject.trim()) {
      nextErrors.subject = "Please add a short subject.";
    }

    if (!nextData.message.trim()) {
      nextErrors.message = "Please share some context for your consultation.";
    } else if (nextData.message.trim().length < 20) {
      nextErrors.message = "Please enter at least 20 characters for useful context.";
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitMessage("The form has errors. Please review highlighted fields.");
      return;
    }

    setSubmitMessage("Thank you. Your message is ready to be sent.");
  }

  function handleBlur(field: keyof ContactFormData) {
    const nextErrors = validate(formData);
    setErrors((prev) => ({
      ...prev,
      [field]: nextErrors[field],
    }));
  }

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
              psicológico-organizacional, escríbeme. También atiendo consultas de colegas que
              buscan orientación sobre intervención en el trabajo.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
          <div className="rounded-xl bg-surface-container-low p-10 md:col-span-7 md:p-14">
            <h3 className="mb-10 font-headline text-3xl text-primary">Formulario de consulta</h3>
            <form className="space-y-8" noValidate onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="full-name"
                    className="block px-1 font-label text-sm font-semibold text-on-surface-variant"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="full-name"
                    name="fullName"
                    autoComplete="name"
                    required
                    value={formData.fullName}
                    onChange={(event) => {
                      setFormData((current) => ({ ...current, fullName: event.target.value }));
                    }}
                    onBlur={() => {
                      handleBlur("fullName");
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "full-name-error" : undefined}
                    className="w-full rounded-lg border border-transparent bg-surface-container-highest p-4 transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
                    placeholder="Escribe tu nombre"
                    type="text"
                  />
                  {errors.fullName && (
                    <p id="full-name-error" className="px-1 text-sm text-error">
                      {errors.fullName}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block px-1 font-label text-sm font-semibold text-on-surface-variant"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={formData.email}
                    onChange={(event) => {
                      setFormData((current) => ({ ...current, email: event.target.value }));
                    }}
                    onBlur={() => {
                      handleBlur("email");
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="w-full rounded-lg border border-transparent bg-surface-container-highest p-4 transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
                    placeholder="correo@ejemplo.com"
                    type="email"
                  />
                  {errors.email && (
                    <p id="email-error" className="px-1 text-sm text-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <fieldset aria-describedby={errors.topic ? "topic-error" : undefined}>
                  <legend className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                    ¿En qué puedo ayudarte?
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {topicOptions.map((option) => {
                      const inputId = `topic-${option.toLowerCase().replaceAll(" ", "-")}`;
                      const isSelected = formData.topic === option;

                      return (
                        <label
                          key={option}
                          htmlFor={inputId}
                          className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                            isSelected
                              ? "border-secondary bg-secondary text-on-secondary"
                              : "border-transparent bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary"
                          }`}
                        >
                          <input
                            id={inputId}
                            type="radio"
                            name="topic"
                            value={option}
                            checked={isSelected}
                            className="sr-only"
                            onChange={(event) => {
                              setFormData((current) => ({ ...current, topic: event.target.value }));
                            }}
                            onBlur={() => {
                              handleBlur("topic");
                            }}
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {errors.topic && (
                  <p id="topic-error" className="px-1 text-sm text-error">
                    {errors.topic}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="subject"
                  className="block px-1 font-label text-sm font-semibold text-on-surface-variant"
                >
                  Asunto
                </label>
                <input
                  id="subject"
                  name="subject"
                  autoComplete="organization-title"
                  required
                  value={formData.subject}
                  onChange={(event) => {
                    setFormData((current) => ({ ...current, subject: event.target.value }));
                  }}
                  onBlur={() => {
                    handleBlur("subject");
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  className="w-full rounded-lg border border-transparent bg-surface-container-highest p-4 transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
                  placeholder="Empresa, tamaño del equipo, urgencia…"
                  type="text"
                />
                {errors.subject && (
                  <p id="subject-error" className="px-1 text-sm text-error">
                    {errors.subject}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="block px-1 font-label text-sm font-semibold text-on-surface-variant"
                >
                  Tu mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={(event) => {
                    setFormData((current) => ({ ...current, message: event.target.value }));
                  }}
                  onBlur={() => {
                    handleBlur("message");
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={`message-help ${errors.message ? "message-error" : ""}`.trim()}
                  className="w-full rounded-lg border border-transparent bg-surface-container-highest p-4 transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
                  placeholder="Contexto, objetivos y cualquier dato que consideres útil…"
                  rows={5}
                />
                <p id="message-help" className="px-1 text-sm text-on-surface-variant">
                  Incluye al menos 20 caracteres para poder orientarte mejor.
                </p>
                {errors.message && (
                  <p id="message-error" className="px-1 text-sm text-error">
                    {errors.message}
                  </p>
                )}
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-10 py-4 font-label font-bold tracking-wide text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:w-auto"
                >
                  Enviar mensaje
                  <span className="material-symbols-outlined text-xl" aria-hidden>
                    send
                  </span>
                </button>
                <p className="mt-4 text-sm text-on-surface-variant" aria-live="polite">
                  {submitMessage}
                </p>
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
                <p className="text-sm text-on-surface-variant">
                  Reemplaza estos datos por tu correo, teléfono y ubicación reales.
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
                        contacto@ejemplo.com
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
                      <p className="text-lg font-medium">+00 000 000 000</p>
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
                        Ciudad, país
                        <br />
                        (Consultas presenciales u online según acuerdo)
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

            <div className="rounded-xl bg-tertiary-container/30 p-8">
              <h4 className="mb-3 flex items-center gap-2 font-headline text-lg">
                <span className="material-symbols-outlined text-tertiary" aria-hidden>
                  security
                </span>
                Nota sobre confidencialidad
              </h4>
              <p className="text-sm leading-relaxed text-on-tertiary-container">
                Esta web debe publicarse siempre con HTTPS para proteger la información en tránsito.
                En proyectos con empresas, los informes agregados protegen la identidad individual;
                los datos sensibles se tratan según acuerdo de confidencialidad y normativa aplicable.
              </p>
            </div>
          </div>
        </div>

        <section className="mt-32">
          <div className="mb-16 text-center">
            <span className="font-label text-xs font-bold tracking-[0.2em] text-primary uppercase">
              Dudas habituales
            </span>
            <h3 className="mt-4 font-headline text-4xl">Preguntas frecuentes</h3>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                ¿Qué ocurre en el primer contacto?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Es una conversación exploratoria: entiendo tu contexto, quiénes intervienen y qué
                buscas, respondo tus dudas sobre metodología y plazos, y vemos juntos si te conviene
                una propuesta formal.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                ¿Cuánto duran talleres y sesiones?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Depende del diseño: los talleres suelen ir de mediodía a jornada completa; el
                acompañamiento a equipos o liderazgo se acuerda en bloques recurrentes (p. ej.
                quincenales). Lo concretamos contigo en la propuesta.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                ¿Cómo se factura?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Trabajo con presupuestos cerrados por proyecto o honorarios por jornada, según
                alcance. Te entrego documentación adecuada para la contabilidad de la empresa; los
                detalles los acordamos por escrito antes de iniciar.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                ¿Qué confidencialidad hay en entornos laborales?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Los contenidos individuales de entrevistas o grupos focales no se exponen con
                identificación sin consentimiento; los informes priorizan patrones y
                recomendaciones. Las excepciones legales o de seguridad se revisan al inicio del
                encargo.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
