export function HomeIntro() {
  return (
    <section className="bg-surface px-8 py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-20 md:flex-row">
        <div className="relative md:w-1/2">
          <div className="aspect-[4/5] overflow-hidden rounded-xl bg-surface-container-high shadow-sm">
            <img
              alt="Retrato de una terapeuta"
              className="h-full w-full object-cover contrast-125 grayscale"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDahmygjbe0hu_en2eWBpZcAbqSt2UacYpl2vQea5l1ijuIzDuKZvyij5rs3TVj6XUKxK93UJhLxfJ1tDYfWO_cHOFf1NCnRqnAPrHI_BjxvyHaT6Zbvky3iC4mFBkgUWgUEx8pwjAmX4QmfD68mVYh5pugUEFTNyMWP4-n-8sNfEvWDpwjhoMcPGAqutoxnBlV_8AiY97M2FCcAeJfLI2wZx746SVvKRkK88P8v-SvMEDNoz2rVzOjuqxZ-XYG35-4c2TMLKDgvOIT"
            />
          </div>
          <div className="absolute -right-10 -bottom-10 -z-10 hidden h-48 w-48 rounded-full bg-tertiary-container opacity-50 md:block" />
        </div>
        <div className="space-y-8 md:w-1/2">
          <span className="font-label text-sm tracking-widest text-primary uppercase">
            Nuestra filosofía
          </span>
          <h2 className="font-headline text-4xl leading-tight font-bold text-primary italic md:text-5xl">
            Un santuario para la mente moderna.
          </h2>
          <p className="font-body text-lg leading-relaxed text-on-surface-variant">
            Creo que la terapia debería sentirse menos como una cita clínica y más como un regreso a
            ti. Aquí creamos espacio para lo no dicho, con prácticas basadas en la evidencia para
            tejer una narrativa de sanación y resiliencia.
          </p>
          <div className="border-l-2 border-tertiary-container pl-6">
            <p className="font-headline text-2xl text-primary italic">
              &ldquo;El alma es como un animal salvaje. No quiere que la persigan: quiere un lugar
              seguro donde emerger.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
