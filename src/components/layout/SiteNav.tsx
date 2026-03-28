const navLink =
  "font-label text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors";

export function SiteNav() {
  return (
    <header className="fixed top-0 z-50 w-full bg-white/80 shadow-sm glass-nav dark:bg-slate-900/80 dark:shadow-none">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <a
          href="#home"
          className="font-headline text-2xl font-bold italic tracking-tight text-blue-900 dark:text-blue-100"
        >
          La Editorial Serena
        </a>
        <div className="hidden items-center gap-x-8 md:flex">
          <a href="#home" className={navLink}>
            Inicio
          </a>
          <a href="#about" className={navLink}>
            Sobre mí
          </a>
          <a href="#services" className={navLink}>
            Servicios
          </a>
          <a href="#contact" className={navLink}>
            Contacto
          </a>
        </div>
        <a
          href="#contact"
          className="rounded-full bg-primary px-6 py-2 font-label text-sm font-medium text-on-primary duration-200 ease-in-out hover:scale-95 hover:opacity-90"
        >
          Reservar
        </a>
      </nav>
    </header>
  );
}
