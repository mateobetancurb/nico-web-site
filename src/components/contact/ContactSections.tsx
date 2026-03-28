export function ContactSections() {
  return (
    <div
      id="contact"
      className="scroll-mt-28 bg-background px-6 pt-24 pb-24 font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <section className="mb-20">
          <div className="max-w-3xl">
            <h2 className="mb-6 font-headline text-5xl leading-tight font-bold tracking-tight text-on-surface md:text-6xl">
              Begin Your <span className="text-primary italic">Soft Return</span> to Self.
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-on-surface-variant">
              Whether you have questions about the therapeutic process or are ready to schedule your
              first session, I am here to provide a safe, non-judgmental space for your journey.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
          <div className="rounded-xl bg-surface-container-low p-10 md:col-span-7 md:p-14">
            <h3 className="mb-10 font-headline text-3xl text-primary">Inquiry Form</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                    Full Name
                  </label>
                  <input
                    className="w-full rounded-lg border-none bg-surface-container-highest p-4 transition-all focus:ring-2 focus:ring-primary/20"
                    placeholder="Enter your name"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                    Email Address
                  </label>
                  <input
                    className="w-full rounded-lg border-none bg-surface-container-highest p-4 transition-all focus:ring-2 focus:ring-primary/20"
                    placeholder="email@example.com"
                    type="email"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                  How can I help you?
                </label>
                <div className="flex flex-wrap gap-3 py-2">
                  <button
                    type="button"
                    className="rounded-full bg-secondary-container px-5 py-2 text-sm font-medium text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    Individual Therapy
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-secondary-container px-5 py-2 text-sm font-medium text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    Couples Counseling
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-secondary-container px-5 py-2 text-sm font-medium text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    Clinical Consultation
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                  Subject
                </label>
                <input
                  className="w-full rounded-lg border-none bg-surface-container-highest p-4 transition-all focus:ring-2 focus:ring-primary/20"
                  placeholder="What is this regarding?"
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label className="block px-1 font-label text-sm font-semibold text-on-surface-variant">
                  Your Message
                </label>
                <textarea
                  className="w-full rounded-lg border-none bg-surface-container-highest p-4 transition-all focus:ring-2 focus:ring-primary/20"
                  placeholder="Please share as much or as little as you feel comfortable with..."
                  rows={5}
                />
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-10 py-4 font-label font-bold tracking-wide text-on-primary transition-transform hover:scale-[0.98] md:w-auto"
                >
                  Send Message
                  <span className="material-symbols-outlined text-xl">send</span>
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-12 md:col-span-5">
            <div className="group relative">
              <div className="absolute -inset-4 -z-10 rounded-xl bg-primary-container/10 blur-xl transition-all group-hover:bg-primary-container/20" />
              <div className="space-y-8 rounded-xl bg-surface-container-lowest p-8">
                <h3 className="border-l-4 border-tertiary-container pl-4 font-headline text-2xl text-primary">
                  Direct Reach
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <p className="mb-1 font-label text-xs tracking-widest text-on-surface-variant uppercase">
                        Email
                      </p>
                      <a
                        className="text-lg font-medium transition-colors hover:text-primary"
                        href="mailto:hello@sereneeditorial.com"
                      >
                        hello@sereneeditorial.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <p className="mb-1 font-label text-xs tracking-widest text-on-surface-variant uppercase">
                        Phone
                      </p>
                      <p className="text-lg font-medium">+1 (555) 234-8901</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <p className="mb-1 font-label text-xs tracking-widest text-on-surface-variant uppercase">
                        Office Location
                      </p>
                      <p className="text-lg leading-relaxed font-medium">
                        42nd Haven St., Suite 400
                        <br />
                        Portland, OR 97201
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-xl shadow-2xl shadow-on-surface/5">
              <img
                alt="Minimalist therapy office with natural light"
                className="h-full w-full object-cover grayscale-[20%] transition-all duration-700 hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKvn9cQTYp_yUKc9Pfhdrcy1mAMsheD61ZyL9zlG9afM123uVjVPEVa8N_zDc1Tn2lO-Tkl4lrfK2eypYw6e-vP7uQRzhNK4LP0vOQLh8NHI7ovxkCtOW8yobNe59JpM5KR3h0zV89BHBKZG5hfIg8HH5_poOKZfXQzEz346yZ1d9LF9LG0Z8_wB0tRnGlL76ziUyUH1swHtMx9mSdzHWwQBIqVun0jmBixbxAhOl5Q4QI1O5yNvOYjokhozSWuJqEzz3OhV9WcSNX"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>

            <div className="rounded-xl bg-tertiary-container/30 p-8">
              <h4 className="mb-3 flex items-center gap-2 font-headline text-lg">
                <span className="material-symbols-outlined text-tertiary">security</span>
                Confidentiality Note
              </h4>
              <p className="text-sm leading-relaxed text-on-tertiary-container">
                Communications via this form are encrypted. However, please refrain from sharing
                sensitive clinical information until we establish a secure client portal connection.
              </p>
            </div>
          </div>
        </div>

        <section className="mt-32">
          <div className="mb-16 text-center">
            <span className="font-label text-xs font-bold tracking-[0.2em] text-primary uppercase">
              Clarity & Ease
            </span>
            <h3 className="mt-4 font-headline text-4xl">Frequently Asked Questions</h3>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                What happens in the first session?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Our first meeting is an &quot;intake&quot; session—a gentle exploration of your
                history and what brings you here today. We&apos;ll discuss your goals and see if my
                approach feels like a helpful fit for your needs.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                How long do sessions last?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Standard individual sessions are 50 minutes. We call this the &quot;therapeutic
                hour.&quot; This allows for a focused deep-dive while leaving space for reflection
                afterward.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                Do you accept insurance?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                I operate as an out-of-network provider. I can provide &quot;superbills&quot; which
                you can submit to your insurance for potential reimbursement depending on your
                specific plan&apos;s benefits.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-10 transition-shadow duration-300 hover:shadow-lg">
              <h4 className="mb-4 font-headline text-xl text-on-surface">
                Is therapy confidential?
              </h4>
              <p className="leading-relaxed text-on-surface-variant">
                Absolutely. Privacy is the cornerstone of healing. Your information is protected by
                law, with specific exceptions related to safety which we will review in detail
                during our first session.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
