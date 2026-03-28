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
            <a
              className="text-sm text-slate-500 underline-offset-4 transition-all hover:text-blue-700 hover:underline dark:text-slate-400 dark:hover:text-blue-300"
              href="#"
            >
              Política de privacidad
            </a>
            <a
              className="text-sm text-slate-500 underline-offset-4 transition-all hover:text-blue-700 hover:underline dark:text-slate-400 dark:hover:text-blue-300"
              href="#"
            >
              Términos y condiciones
            </a>
            <a
              className="text-sm text-slate-500 underline-offset-4 transition-all hover:text-blue-700 hover:underline dark:text-slate-400 dark:hover:text-blue-300"
              href="#"
            >
              Credenciales
            </a>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="font-sans text-sm font-bold tracking-widest text-blue-900 uppercase dark:text-blue-100">
            Conectar
          </h4>
          <div className="flex flex-col space-y-2">
            <a
              className="text-sm text-slate-500 underline-offset-4 transition-all hover:text-blue-700 hover:underline dark:text-slate-400 dark:hover:text-blue-300"
              href="#"
            >
              LinkedIn
            </a>
            <a
              className="text-sm text-slate-500 underline-offset-4 transition-all hover:text-blue-700 hover:underline dark:text-slate-400 dark:hover:text-blue-300"
              href="#"
            >
              Instagram
            </a>
            <a
              className="text-sm text-slate-500 underline-offset-4 transition-all hover:text-blue-700 hover:underline dark:text-slate-400 dark:hover:text-blue-300"
              href="#"
            >
              Psychology Today
            </a>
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
