import { navLinkClassName } from "./utils";

export function SiteNav() {
  return (
    <header className="fixed top-0 z-50 w-full bg-slate-950/80 shadow-sm glass-nav dark:shadow-none">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <a
          href="#home"
          className="font-headline text-2xl font-bold italic tracking-tight text-blue-100"
        >
          Nicolás Betancur
        </a>
        <div className="hidden items-center gap-x-8 md:flex">
          <a href="#home" className={navLinkClassName}>
            Inicio
          </a>
          <a href="#about" className={navLinkClassName}>
            Sobre mí
          </a>
          <a href="#services" className={navLinkClassName}>
            Servicios
          </a>
          <a href="#contact" className={navLinkClassName}>
            Contacto
          </a>
        </div>
        <a
          href="#contact"
          className="rounded-full bg-primary px-6 py-2 font-label text-sm font-medium text-on-primary duration-200 ease-in-out hover:scale-95 hover:opacity-90"
        >
          Reservar cita
        </a>
      </nav>
    </header>
  );
}
