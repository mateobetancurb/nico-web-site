export function HomeSpecializations() {
  return (
    <section className="bg-surface-container-low px-8 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <h2 className="mb-4 font-headline text-4xl font-bold text-primary">
            Clinical Specializations
          </h2>
          <p className="font-body text-on-surface-variant">
            Three pillars of support tailored to your unique circumstances.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex min-h-[400px] flex-col justify-between rounded-xl bg-surface-container-lowest p-11 transition-transform duration-300 hover:-translate-y-2">
            <div>
              <span className="material-symbols-outlined mb-6 text-4xl text-primary">person</span>
              <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
                Individual Therapy
              </h3>
              <p className="font-body leading-relaxed text-on-surface-variant">
                Personalized sessions focusing on anxiety, depression, and personal growth in a
                secure environment.
              </p>
            </div>
            <div className="flex justify-end">
              <a
                href="#services"
                className="flex items-center gap-2 font-label font-bold text-primary transition-all hover:gap-4"
              >
                Learn More <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </div>
          <div className="flex min-h-[400px] flex-col justify-between rounded-xl bg-surface-container-lowest p-11 transition-transform duration-300 hover:-translate-y-2 md:mt-12">
            <div>
              <span className="material-symbols-outlined mb-6 text-4xl text-primary">favorite</span>
              <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
                Couples Therapy
              </h3>
              <p className="font-body leading-relaxed text-on-surface-variant">
                Rekindling connection and improving communication through empathetic mediation and
                shared understanding.
              </p>
            </div>
            <div className="flex justify-end">
              <a
                href="#services"
                className="flex items-center gap-2 font-label font-bold text-primary transition-all hover:gap-4"
              >
                Learn More <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </div>
          <div className="flex min-h-[400px] flex-col justify-between rounded-xl bg-surface-container-lowest p-11 transition-transform duration-300 hover:-translate-y-2">
            <div>
              <span className="material-symbols-outlined mb-6 text-4xl text-primary">groups</span>
              <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
                Group Therapy
              </h3>
              <p className="font-body leading-relaxed text-on-surface-variant">
                Finding strength in shared experiences and collective healing within a curated
                community of support.
              </p>
            </div>
            <div className="flex justify-end">
              <a
                href="#services"
                className="flex items-center gap-2 font-label font-bold text-primary transition-all hover:gap-4"
              >
                Learn More <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
