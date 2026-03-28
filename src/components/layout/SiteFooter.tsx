export function SiteFooter() {
  return (
    <footer className="w-full bg-slate-100 pt-20 pb-10 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-8 text-left md:grid-cols-3">
        <div className="space-y-4">
          <div className="font-serif text-lg font-semibold text-blue-900 dark:text-blue-100">
            Nicolás Betancur
          </div>
          <p className="font-sans text-sm leading-relaxed tracking-wide text-slate-500 dark:text-slate-400">
            Psicología organizacional para empresas y equipos: diagnóstico, intervención y
            acompañamiento basado en la evidencia en el ámbito laboral.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-sans text-sm font-bold tracking-widest text-blue-900 uppercase dark:text-blue-100">
            Recursos
          </h4>
          <div className="flex flex-col space-y-2">
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Política de privacidad
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Términos y condiciones
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Credenciales
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Resource pages will be published soon.
            </p>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="font-sans text-sm font-bold tracking-widest text-blue-900 uppercase dark:text-blue-100">
            Conectar
          </h4>
          <div className="flex flex-col space-y-2">
            <span className="text-sm text-slate-500 dark:text-slate-400">
              LinkedIn
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Instagram
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Psychology Today
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Social profiles can be shared directly during first contact.
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-16 max-w-7xl border-t border-slate-200 px-8 pt-8 text-center md:text-left dark:border-slate-800">
        <p className="font-sans text-xs tracking-wide text-slate-500 dark:text-slate-400">
          © 2026 Nicolás Betancur. Psicólogo colegiado.
        </p>
      </div>
    </footer>
  );
}
