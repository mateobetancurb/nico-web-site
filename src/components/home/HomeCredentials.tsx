type Credential = {
  title: string;
  issuer: string;
  year?: string;
  href: string;
};

const universityDiploma: Credential = {
  title: "Diploma universitario en Psicología",
  issuer: "Universidad (pendiente por actualizar)",
  year: "Año por confirmar",
  href: "#",
};

const certifications: Credential[] = [
  {
    title: "Certificación en gestión del clima organizacional",
    issuer: "Entidad certificadora (placeholder)",
    year: "2024",
    href: "#",
  },
  {
    title: "Certificación en liderazgo y desarrollo de equipos",
    issuer: "Entidad certificadora (placeholder)",
    year: "2023",
    href: "#",
  },
  {
    title: "Certificación en bienestar y riesgos psicosociales",
    issuer: "Entidad certificadora (placeholder)",
    year: "2022",
    href: "#",
  },
];

function CredentialLink({ href }: { href: string }) {
  const isPlaceholderLink = href === "#";

  return (
    <a
      href={href}
      target={isPlaceholderLink ? undefined : "_blank"}
      rel={isPlaceholderLink ? undefined : "noreferrer"}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 px-5 py-2 font-label text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-fixed"
      aria-label="Ver certificado"
    >
      <span className="material-symbols-outlined text-lg" aria-hidden>
        open_in_new
      </span>
      Ver certificado
    </a>
  );
}

export function HomeCredentials() {
  return (
    <section
      id="home-credentials"
      className="scroll-mt-28 bg-background px-8 py-24 text-on-surface"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <span className="mb-4 block font-label text-sm tracking-widest text-primary uppercase">
            Formación y certificaciones
          </span>
          <h3 className="font-headline text-4xl leading-tight font-bold text-primary italic md:text-5xl">
            Trayectoria académica verificable.
          </h3>
        </div>

        <div className="mb-8 rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-10 shadow-sm md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 font-label text-xs tracking-widest text-primary uppercase">
                Credencial principal
              </p>
              <h4 className="mb-3 font-serif text-2xl leading-tight font-bold md:text-3xl">
                {universityDiploma.title}
              </h4>
              <p className="text-on-surface-variant">
                {universityDiploma.issuer}
                {universityDiploma.year ? ` · ${universityDiploma.year}` : ""}
              </p>
            </div>
            <CredentialLink href={universityDiploma.href} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((credential) => (
            <article
              key={`${credential.title}-${credential.year ?? "no-year"}`}
              className="flex h-full flex-col justify-between rounded-xl border border-outline-variant/10 bg-surface-container-low p-8 shadow-sm"
            >
              <div>
                <span className="material-symbols-outlined mb-6 text-3xl text-tertiary" aria-hidden>
                  workspace_premium
                </span>
                <h4 className="mb-3 font-serif text-xl font-bold text-on-surface">
                  {credential.title}
                </h4>
                <p className="mb-6 text-sm leading-relaxed text-on-surface-variant">
                  {credential.issuer}
                  {credential.year ? ` · ${credential.year}` : ""}
                </p>
              </div>
              <CredentialLink href={credential.href} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
