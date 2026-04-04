import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinkClassName, navLinks } from "@/components/layout/utils";

export function SiteNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileMenuId = "primary-navigation-mobile";

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="fixed top-0 z-50 w-full bg-slate-950/80 shadow-sm glass-nav dark:shadow-none">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 md:px-8"
        aria-label="Principal"
      >
        <a
          href="#home"
          className="min-w-0 flex-1 pr-3 font-headline text-xl font-bold italic leading-tight tracking-tight text-blue-100 sm:text-2xl"
          onClick={closeMenu}
        >
          Nicolás Betancur
        </a>
        <div className="hidden items-center gap-x-4 md:flex">
          {navLinks.map((item) => (
            <a key={item.id} href={item.href} className={navLinkClassName}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="shrink-0 flex items-center gap-2 sm:gap-3">
          <a
            href="#contact"
            className="inline-flex min-h-10 shrink-0 items-center rounded-full bg-primary px-4 py-2 font-label text-xs font-medium text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:min-h-11 sm:px-6 sm:text-sm"
          >
            Reservar cita
          </a>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/30 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-fixed focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 md:hidden"
            aria-controls={mobileMenuId}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Cerrar menú principal" : "Abrir menú principal"}
            onClick={() => {
              setIsMenuOpen((current) => !current);
            }}
          >
            {isMenuOpen ? (
              <X className="size-6" aria-hidden />
            ) : (
              <Menu className="size-6" aria-hidden />
            )}
          </button>
        </div>
      </nav>
      <div
        id={mobileMenuId}
        className={`${isMenuOpen ? "block" : "hidden"} border-t border-white/10 bg-slate-950/95 px-4 py-4 sm:px-6 md:hidden`}
      >
        <ul className="space-y-2">
          {navLinks.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className="inline-flex min-h-11 w-full items-center rounded-md px-2 font-label text-white transition-colors hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-fixed"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
