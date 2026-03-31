export default function AlteraxLandingPage() {
  const features = [
    {
      title: "Mesh to CAD, rebuilt for engineers",
      description:
        "Convert raw STL, OBJ, and scan meshes into clean, editable CAD-oriented geometry with far less manual remodeling.",
    },
    {
      title: "Production-minded output",
      description:
        "Generate geometry designed for downstream engineering workflows, design iteration, and manufacturing review.",
    },
    {
      title: "AI that respects geometry intent",
      description:
        "ALTERAX analyzes surfaces, edges, and structure to reconstruct more usable engineering models from imperfect mesh input.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Upload your mesh",
      description: "Import STL, OBJ, or scan-derived mesh files in seconds.",
    },
    {
      step: "02",
      title: "Run AX Convert",
      description: "Our geometry engine infers surfaces, rebuilds structure, and prepares editable output.",
    },
    {
      step: "03",
      title: "Export into your workflow",
      description: "Review the result and move faster in CAD, reverse engineering, or manufacturing prep.",
    },
  ];

  const useCases = [
    "Reverse engineering legacy components",
    "Converting 3D scans into editable CAD",
    "Reducing manual remodeling time",
    "Preparing geometry for production",
    "Accelerating industrial design iteration",
    "Supporting mechanical engineering teams",
  ];

  const plans = [
    {
      name: "AX Pro",
      price: "$79/mo",
      description: "For individual engineers and early adopters.",
      items: [
        "20 conversions per month",
        "STEP and IGES export",
        "Standard processing queue",
        "Up to 50 MB per file",
      ],
    },
    {
      name: "AX Team",
      price: "$299/mo",
      description: "For small engineering and product teams.",
      items: [
        "100 conversions per month",
        "Priority processing",
        "Shared workspace",
        "Version history",
      ],
      featured: true,
    },
    {
      name: "AX Enterprise",
      price: "Custom",
      description: "For high-volume and advanced workflows.",
      items: [
        "High-volume usage",
        "API and integration support",
        "Dedicated onboarding",
        "Private deployment options",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#050914] text-white selection:bg-cyan-400/25 selection:text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-8rem] top-[-6rem] h-[24rem] w-[24rem] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute right-[-6rem] top-[8rem] h-[20rem] w-[20rem] rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-[-6rem] left-[30%] h-[18rem] w-[18rem] rounded-full bg-sky-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_35%)]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050914]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/25 bg-white/5 shadow-[0_0_40px_rgba(34,211,238,0.12)]">
              <span className="text-base font-semibold tracking-[0.24em] text-cyan-300">X</span>
            </div>
            <div>
              <div className="text-lg font-semibold tracking-[0.28em]">ALTERAX</div>
              <div className="text-[10px] uppercase tracking-[0.34em] text-white/45">
                The Geometry Engine
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#how-it-works" className="transition hover:text-white">How it works</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="hidden rounded-xl border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-white/25 hover:bg-white/5 md:inline-flex"
            >
              View Pricing
            </a>
            <a
              href="#contact"
              className="inline-flex rounded-xl bg-cyan-400 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
            >
              Book Demo
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-20 pt-16 lg:grid-cols-2 lg:px-8 lg:pb-28 lg:pt-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.26em] text-cyan-200">
              AI mesh-to-CAD conversion for engineering teams
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] md:text-6xl lg:text-7xl">
              From mesh to
              <span className="block bg-gradient-to-r from-cyan-300 via-white to-blue-300 bg-clip-text text-transparent">
                manufacturable.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68 md:text-xl">
              ALTERAX transforms raw 3D mesh files into clean, editable CAD-oriented geometry using advanced AI — helping engineers move faster from scan data to usable models.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-6 py-3.5 text-base font-medium text-slate-950 transition hover:bg-cyan-300"
              >
                Request Demo
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-base font-medium text-white transition hover:border-white/25 hover:bg-white/10"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-8 grid gap-3 text-sm text-white/55 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">STL, OBJ, scan mesh input</div>
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">CAD-oriented export workflow</div>
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">Built for mechanical engineering</div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-[2rem] bg-cyan-400/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0A1220] px-4 py-3">
                <div>
                  <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">AX Convert</div>
                  <div className="mt-1 text-sm text-white/75">Mesh reconstruction preview</div>
                </div>
                <div className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                  Surface confidence: 98%
                </div>
              </div>

              <div className="relative h-[28rem] overflow-hidden rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,#0a1323_0%,#08101c_100%)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_72%_35%,rgba(59,130,246,0.16),transparent_26%)]" />

                <div className="absolute left-8 top-8 h-48 w-48 rotate-12 rounded-3xl border border-cyan-300/25">
                  <div className="h-full w-full bg-[linear-gradient(transparent_95%,rgba(255,255,255,0.07)_95%),linear-gradient(90deg,transparent_95%,rgba(255,255,255,0.07)_95%)] bg-[size:20px_20px] opacity-75" />
                </div>

                <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_0_60px_rgba(34,211,238,0.12)] backdrop-blur-sm">
                  <div className="absolute inset-5 rounded-[1.5rem] bg-gradient-to-br from-cyan-300/30 via-blue-400/10 to-transparent" />
                  <div className="absolute inset-8 rounded-[1.2rem] border border-cyan-200/25 bg-gradient-to-br from-cyan-200/10 to-white/0" />
                </div>

                <div className="absolute bottom-10 right-8 h-52 w-52 -rotate-12 rounded-[2rem] border border-blue-300/20 bg-gradient-to-br from-blue-400/20 to-cyan-300/5 shadow-[0_0_40px_rgba(59,130,246,0.14)]" />

                <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/10 bg-black/25 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs uppercase tracking-[0.24em] text-white/45">Pipeline</div>
                      <div className="mt-2 text-sm text-white/75">
                        Mesh cleanup → feature inference → surface rebuild → export
                      </div>
                    </div>
                    <div className="h-2 w-28 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-300 to-blue-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <div className="text-sm uppercase tracking-[0.26em] text-cyan-200/75">Features</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
              Built for the mesh-to-CAD workflow engineers actually need.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl"
              >
                <div className="mb-4 h-10 w-10 rounded-2xl border border-cyan-300/20 bg-cyan-400/10" />
                <h3 className="text-xl font-medium text-white">{feature.title}</h3>
                <p className="mt-3 leading-7 text-white/65">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1.4fr] lg:items-start">
            <div>
              <div className="text-sm uppercase tracking-[0.26em] text-cyan-200/75">How it works</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                Three steps from raw mesh to usable engineering geometry.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-white/65">
                ALTERAX focuses on the high-friction part of reverse engineering: turning imperfect mesh data into geometry your team can actually work with.
              </p>
            </div>

            <div className="grid gap-4">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <div className="text-sm font-medium tracking-[0.22em] text-cyan-200/75">{item.step}</div>
                  <h3 className="mt-3 text-xl font-medium">{item.title}</h3>
                  <p className="mt-2 leading-7 text-white/65">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="use-cases" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_12px_50px_rgba(0,0,0,0.24)] backdrop-blur-xl lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <div className="text-sm uppercase tracking-[0.26em] text-cyan-200/75">Use cases</div>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                  Designed for teams working where mesh meets manufacturing.
                </h2>
                <p className="mt-5 leading-7 text-white/65">
                  Whether you are rebuilding scanned parts, accelerating design recovery, or reducing time spent remodeling complex shapes, ALTERAX is built for the engineering bottleneck.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {useCases.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-[#0A1220]/80 px-5 py-4 text-white/80"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <div className="text-sm uppercase tracking-[0.26em] text-cyan-200/75">Pricing</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
              Premium pricing built around engineering ROI.
            </h2>
            <p className="mt-5 leading-7 text-white/65">
              Start with individual usage, scale to teams, and expand into high-volume workflows as your geometry pipeline grows.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[1.75rem] border p-6 backdrop-blur-xl ${
                  plan.featured
                    ? "border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_60px_rgba(34,211,238,0.12)]"
                    : "border-white/10 bg-white/5"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold">{plan.name}</h3>
                    <p className="mt-2 text-white/60">{plan.description}</p>
                  </div>
                  {plan.featured ? (
                    <div className="rounded-full border border-cyan-300/25 bg-cyan-300/15 px-3 py-1 text-xs uppercase tracking-[0.22em] text-cyan-100">
                      Popular
                    </div>
                  ) : null}
                </div>

                <div className="mt-8 text-4xl font-semibold tracking-[-0.04em]">{plan.price}</div>

                <ul className="mt-8 space-y-3 text-white/72">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 font-medium transition ${
                    plan.featured
                      ? "bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                      : "border border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10"
                  }`}
                >
                  {plan.name === "AX Enterprise" ? "Talk to Sales" : "Get Started"}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-20">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-white/5 to-blue-400/10 p-8 shadow-[0_14px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
              <div>
                <div className="text-sm uppercase tracking-[0.26em] text-cyan-200/75">Book a demo</div>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                  See how ALTERAX fits into your engineering workflow.
                </h2>
                <p className="mt-5 max-w-2xl leading-7 text-white/68">
                  Get an early look at AX Convert, talk through your mesh-to-CAD use case, and explore whether ALTERAX is a fit for your team.
                </p>
              </div>

              <form className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-[#08101D]/80 p-5">
                <input
                  type="text"
                  placeholder="Name"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-cyan-300/40"
                />
                <input
                  type="email"
                  placeholder="Work email"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-cyan-300/40"
                />
                <textarea
                  rows="4"
                  placeholder="Tell us about your workflow"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-cyan-300/40"
                />
                <button
                  type="button"
                  className="rounded-xl bg-cyan-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
                >
                  Request Demo
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
