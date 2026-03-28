export function AboutSections() {
  return (
    <div id="about" className="scroll-mt-28 bg-background text-on-surface">
      <div className="mx-auto max-w-7xl px-8 pt-24 pb-24">
        <section className="mb-24 lg:mb-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-xl shadow-2xl">
                <img
                  alt="Professional portrait of Dr. Elena Thorne"
                  className="h-full w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcVvHyrg_KgF1Z22NwkFdQOD5FEW0F329ai6G7G3016TI9EZGKqzxPkX5FLNuZhjl1fB50RDtj3ybiJhs7jqka59NJjYqhsip2RPRi-y-4eI4wpMT80dUD8MGVrVzBl4gb9ZG4vVbFbHqjVRXbDMZ2t3TsqitUIfwQuUEZRRM6ycqUSAloj1CTbvkUK2J8vuCj9G7409GoVWEPtBQbssPHi7ah0SWTYPC_YV7V3ZD3_h0JfpNY6eBIG-I7-IWeF7_WKuAqF23eDXc7"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 -z-10 h-48 w-48 rounded-full bg-tertiary-container/40 blur-3xl" />
            </div>
            <div className="lg:col-span-7 lg:pl-12">
              <span className="mb-4 block font-label text-sm tracking-widest text-primary uppercase">
                Founding Psychologist
              </span>
              <h2 className="mb-8 font-serif text-5xl leading-tight font-bold tracking-tight text-on-surface lg:text-7xl">
                Cultivating <br />
                <span className="text-primary italic">Inner Resilience</span>
              </h2>
              <p className="mb-8 max-w-xl text-lg leading-relaxed text-on-surface-variant">
                I am Dr. Elena Thorne, a licensed clinical psychologist dedicated to helping
                individuals navigate the complexities of the human experience. My practice is built
                on the belief that therapy is not just about fixing what is broken, but about
                discovering the innate strength and editorial voice within your own life story.
              </p>
              <div className="flex items-center gap-4 text-primary">
                <span
                  className="material-symbols-outlined material-symbols-outlined-filled"
                  aria-hidden
                >
                  verified
                </span>
                <span className="font-label font-medium tracking-wide">
                  PhD in Clinical Psychology, Yale University
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-24 bg-surface-container-low py-24">
          <div className="mx-auto max-w-4xl px-8 text-center">
            <div className="mb-10 flex justify-center">
              <div className="h-16 w-px bg-primary/30" />
            </div>
            <blockquote className="mb-8 font-serif text-3xl leading-snug text-primary italic md:text-4xl">
              &ldquo;Healing is not the absence of the storm, but the discovery of a quiet center
              that remains unshaken while the winds blow.&rdquo;
            </blockquote>
            <cite className="font-label text-sm tracking-widest text-on-surface-variant uppercase not-italic">
              — Dr. Elena Thorne
            </cite>
          </div>
        </section>

        <section className="mb-24 lg:mb-32">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-12 shadow-sm lg:col-span-2">
              <h3 className="mb-6 font-serif text-3xl font-bold text-on-surface">
                The Editorial Approach
              </h3>
              <div className="space-y-6 leading-relaxed text-on-surface-variant">
                <p>
                  In our sessions, we treat your experiences as a narrative that we edit together.
                  We look at the chapters written by trauma, the footnotes of self-doubt, and the
                  overarching themes of your relationships.
                </p>
                <p>
                  My methodology integrates Cognitive Behavioral Therapy (CBT) with Psychodynamic
                  principles, creating a hybrid space that addresses both immediate symptom relief
                  and deep-seated origins. We don&apos;t just solve problems; we refine your
                  perspective.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl bg-secondary-container p-10">
              <div>
                <span className="material-symbols-outlined mb-6 text-4xl text-secondary">
                  school
                </span>
                <h3 className="mb-4 font-serif text-xl font-bold text-on-secondary-container">
                  Education
                </h3>
                <ul className="space-y-3 text-sm font-medium text-on-secondary-container/80">
                  <li>Post-Doctoral Fellowship, Stanford</li>
                  <li>PhD Clinical Psychology, Yale</li>
                  <li>BA Psychology, Columbia University</li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl bg-tertiary-container p-10">
              <div>
                <span className="material-symbols-outlined mb-6 text-4xl text-tertiary">
                  workspace_premium
                </span>
                <h3 className="mb-4 font-serif text-xl font-bold text-on-tertiary-container">
                  Certifications
                </h3>
                <ul className="space-y-3 text-sm font-medium text-on-tertiary-container/80">
                  <li>Board Certified in Clinical Psychology</li>
                  <li>EMDR International Assoc. Certified</li>
                  <li>Advanced CBT Practitioner</li>
                </ul>
              </div>
            </div>
            <div className="group relative h-80 overflow-hidden rounded-xl lg:col-span-2">
              <img
                alt="Quiet workspace with journal and pen"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqBa5KHho2k-uZMabiay_vbFDzATw94wBHWKPEaT-l4wF0-cVNBi6qhSMgGcOj2-EhLShDa6BfdmdODgoyxrh80j_bM0rMC4Ago21VF9HlFEbmDP26m-QDQTLT4eW3tLRoD_sW6Abklr98fp8-XMmO329L29QpIZNV15ws-_ewk4UIBdikZ9a9GzqCG3W4INVKUjgavL3QZEoiIXJtwARbX9lpu5BCz3Aa6TY8drn3pbrNP68cyIO-W0wC7R2yzgSVfKVFIrE_8ujC"
              />
              <div className="absolute inset-0 flex items-end bg-primary/20 p-12 backdrop-blur-[2px]">
                <div className="max-w-md rounded-lg bg-white/90 p-8">
                  <h3 className="mb-2 font-serif text-xl font-bold">Reflective Space</h3>
                  <p className="text-sm text-on-surface-variant">
                    Our environment is designed to be a sanctuary for thought, free from the
                    clinical sterile feel of traditional medical offices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-8">
          <div className="rounded-xl bg-primary p-12 text-center text-on-primary">
            <h3 className="mb-6 font-serif text-3xl font-bold md:text-4xl">
              Ready to begin your new chapter?
            </h3>
            <p className="mx-auto mb-10 max-w-2xl text-on-primary/80">
              I offer a complimentary 15-minute consultation to ensure we are a good fit for your
              therapeutic journey.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-full bg-white px-8 py-4 font-label font-bold text-primary transition-colors hover:bg-primary-fixed"
              >
                Book a Consultation
              </a>
              <a
                href="#services"
                className="rounded-full border border-white/30 px-8 py-4 font-label font-bold transition-colors hover:bg-white/10"
              >
                View Services
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
