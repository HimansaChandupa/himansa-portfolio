
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="page-width scroll-mt-24 py-20"
    >
      <h2 className="section-title">
        Technical Skills
      </h2>

      <p className="mt-3 text-slate-400">
        Technologies and tools I have worked with.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="rounded-2xl border border-white/10
                        bg-[#101829] p-5 transition-colors
                        hover:border-violet-400/50"
          >
            <h3 className="mb-5 text-lg font-semibold text-white">
              {group.title}
            </h3>

            <div className="grid grid-cols-3 gap-3">

              {group.items.map((skill) => (
                <div
                  key={skill.name}
                  className="group flex flex-col
                                    items-center justify-center gap-3
                                    rounded-xl border border-white/5
                                    bg-[#0B101B] px-2 py-5
                                    transition-all duration-300
                                    hover:-translate-y-1
                                    hover:border-violet-400/50"
                >
                  {skill.icon ? (
                    <i
                      aria-hidden="true"
                      className={`devicon-${skill.icon} text-4xl
        ${["GitHub", "IntelliJ IDEA", "Expo"].includes(skill.name)
                          ? "text-white"
                          : "colored"
                        }`}
                    />
                  ) : (
                    <span className="text-xl font-bold text-violet-300">
                      {skill.short}
                    </span>
                  )}

                  <span className="text-center text-xs
                                    text-slate-300 group-hover:text-white">
                    {skill.name}
                  </span>
                </div>
              ))}

            </div>
          </article>
        ))}

      </div>
    </section>
  );
}
