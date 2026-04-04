export function HomeHero() {
  return (
    <section className="relative flex h-[870px] items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          alt="Entorno de trabajo sereno"
          className="h-full w-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXbkA9KvkP96e2GL0XN4DT1Aa73IM7oD1chOG31HBBbksOBkRCLjZJ5kKetexFOVO9gBw_EPBs6eGWqn_AOeq3WTMTzMUqvBRgciqFALjvY6JnLFnjcVvvz1thzEU04YSg11_Bh1BXEsVRPHGqEf8OxyIo7IoQwrkq2RmF1cHqmRzRH1hLauBQKppXeVPFWGorAZdL6iP8yma8wFjIV87eY8F2R6ogk5Gpb2OTIm3_8ALdK26qPfhfcS7m3GSzDmLxzKHIFGoyEmmT"
          width={1920}
          height={870}
          fetchPriority="high"
          decoding="async"
        />
        <div className="editorial-gradient absolute inset-0 opacity-35" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-8">
        <div className="max-w-2xl">
          <h1 className="mb-6 font-headline text-5xl font-bold tracking-tight text-on-primary-fixed italic md:text-7xl">
            Personas y equipos que <br />
            funcionan mejor en el trabajo
          </h1>
          <p className="mb-8 max-w-lg font-body text-lg leading-relaxed text-on-primary-fixed md:text-xl">
            Psicología organizacional aplicada: claridad sobre el clima, la cultura y los procesos
            humanos en tu empresa, con intervenciones alineadas con la evidencia y con tus objetivos
            de negocio.
          </p>
          <div className="flex gap-4">
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center rounded-full bg-primary px-8 py-3 font-label text-lg font-bold text-on-primary transition-all hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-fixed"
            >
              Hablemos de tu organización
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
