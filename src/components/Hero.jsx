import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-white/10">
      <div className="hero-glow" aria-hidden="true" />
      <div className="page-width grid min-h-[570px] items-center gap-12 py-20 md:grid-cols-[1.35fr_0.85fr] md:py-28">
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.18em] text-violet-300">{profile.role}</p>
          <h1 className="max-w-2xl text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="text-violet-300">{profile.name}.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">{profile.introduction}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">

            <a
              href="#projects"
              className="rounded-lg bg-violet-400 px-5 py-3.5
        font-semibold text-slate-950 transition
        hover:bg-violet-300"
            >
              Explore my projects ↗
            </a>

            <a
              href="#skills"
              className="rounded-lg border border-white/20
        px-5 py-3.5 font-semibold text-slate-100
        transition hover:border-violet-300"
            >
              Technical skills
            </a>

            {/* Download CV Button */}
            {profile.cv && (
              <a
                href={profile.cv}
                download="Himansa-Chandupa-CV.pdf"
                className="rounded-lg border border-violet-400
            px-5 py-3.5 font-semibold text-violet-300
            transition-colors hover:bg-violet-400
            hover:text-slate-950"
              >
                ↓ Download CV
              </a>
            )}

          </div>

        </div>

        <div className="relative mx-auto w-full max-w-sm">
          {profile.photo ? (
            <img src={profile.photo} alt={profile.name} className="aspect-square w-full rounded-3xl border border-white/15 object-cover" />
          ) : (
            <div className="rounded-2xl border border-white/15 bg-[#101829] p-6 shadow-2xl shadow-black/30">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-slate-300">developer.js</span>
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-rose-400" />
                  <span className="size-2.5 rounded-full bg-amber-300" />
                  <span className="size-2.5 rounded-full bg-emerald-400" />
                </div>
              </div>
              <pre className="overflow-x-auto pt-5 font-mono text-xs leading-8 text-slate-300 sm:text-sm"><code><span className="text-violet-300">const</span>{' developer = {\n'}{'  focus: '}<span className="text-emerald-300">"software"</span>{',\n  languages: [\n    '}<span className="text-emerald-300">"Java"</span>{', '}<span className="text-emerald-300">"Python"</span>{',\n    '}<span className="text-emerald-300">"PHP"</span>{', '}<span className="text-emerald-300">"JavaScript"</span>{'\n  ],\n  learning: '}<span className="text-violet-300">true</span>{'\n};'}</code></pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
