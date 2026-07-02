const services = [
  "Emergency leak repair",
  "Drain cleaning",
  "Water heater service",
  "Fixture installation",
];

const highlights = [
  { value: "24/7", label: "Rapid dispatch" },
  { value: "4.9★", label: "Local reviews" },
  { value: "15k+", label: "Repairs completed" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <section className="relative isolate px-6 py-8 sm:px-10 lg:px-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.28),_transparent_34%),linear-gradient(135deg,_#07111f_0%,_#0f2744_48%,_#0b1220_100%)]" />
        <div className="absolute right-0 top-24 -z-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/8 px-5 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-400 text-2xl shadow-lg shadow-cyan-500/30">
              🔧
            </div>
            <div>
              <p className="text-lg font-black tracking-tight">BluePipe Pros</p>
              <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">
                Licensed plumbers
              </p>
            </div>
          </div>
          <a
            className="hidden rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-cyan-100 sm:inline-flex"
            href="tel:+15550199111"
          >
            Call (555) 019-9111
          </a>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              Same-day plumbing help for homes and businesses
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
              Fast, clean plumbing repairs when water will not wait.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
              From burst pipes to clogged drains, our certified technicians arrive
              prepared, protect your space, and give upfront pricing before work
              begins.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                className="rounded-full bg-cyan-400 px-8 py-4 text-center font-black text-slate-950 shadow-2xl shadow-cyan-500/30 transition hover:-translate-y-1 hover:bg-cyan-300"
                href="tel:+15550199111"
              >
                Get emergency service
              </a>
              <a
                className="rounded-full border border-white/20 px-8 py-4 text-center font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
                href="#quote"
              >
                Request a free quote
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
              {highlights.map((item) => (
                <div
                  className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur"
                  key={item.label}
                >
                  <p className="text-2xl font-black text-cyan-200">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-300">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-[2.5rem] border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="rounded-[2rem] bg-slate-900 p-8">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-200">
                Today&apos;s availability
              </p>
              <h2 className="mt-4 text-3xl font-black">A plumber can arrive in 60 minutes</h2>
              <div className="mt-8 space-y-4">
                {services.map((service) => (
                  <div
                    className="flex items-center justify-between rounded-2xl bg-white p-4 text-slate-950"
                    key={service}
                  >
                    <span className="font-bold">{service}</span>
                    <span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-black text-cyan-700">
                      ✓
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-3xl bg-cyan-400 p-6 text-slate-950">
                <p className="text-sm font-bold uppercase tracking-[0.2em]">No surprise fees</p>
                <p className="mt-2 text-2xl font-black">Upfront estimate + workmanship guarantee.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 text-slate-950 sm:px-10 lg:px-16" id="quote">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-black uppercase tracking-[0.25em] text-cyan-600">Why homeowners call us</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Professional service from the first call to the final cleanup.
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              ["Clear pricing", "Approve every repair before our tools come out."],
              ["Respectful techs", "Shoe covers, drop cloths, and tidy work areas."],
              ["Reliable fixes", "Quality parts and a guarantee on completed work."],
            ].map(([title, copy]) => (
              <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6" key={title}>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
