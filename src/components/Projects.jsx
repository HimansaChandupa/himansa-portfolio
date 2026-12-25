
import { projects } from "../data/projects";

function ProjectCard({ project }) {
  return (
    <article
      className="group flex flex-col overflow-hidden
            rounded-2xl border border-white/10 bg-[#101829]
            transition-all duration-300 hover:-translate-y-1
            hover:border-violet-400/50"
    >

      {/* Project Screenshot */}

      {project.screenshot && (
        <div className="overflow-hidden bg-[#0B101B]">
          <img
            src={project.screenshot}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="aspect-video w-full object-contain
                        transition-transform duration-500
                        group-hover:scale-105"
          />
        </div>
      )}

      {/* Project Information */}

      <div className="flex flex-1 flex-col p-6">

        <p className="text-xs font-medium uppercase
                tracking-wider text-violet-300">
          {project.category}
        </p>

        <h3 className="mt-3 text-xl font-semibold text-white">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="my-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        {/* Project Features */}

        <details className="mb-5 text-sm text-slate-300">
          <summary className="cursor-pointer font-medium
                    text-violet-300 hover:text-violet-200">
            View project features
          </summary>

          <ul className="mt-3 list-disc space-y-2 pl-5">
            {project.highlights.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </details>

        {/* Project Links */}

        <div className="mt-auto flex flex-wrap gap-4
                border-t border-white/10 pt-5">

          {project.repository && (
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2
                            text-sm font-semibold text-violet-300
                            transition-colors hover:text-white"
            >
              <i
                aria-hidden="true"
                className="devicon-github-original text-xl"
              />
              Source Code
            </a>
          )}

          {project.screenshot && (
            <a
              href={project.screenshot}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold
                            text-violet-300 hover:text-white"
            >
              View Screenshot ↗
            </a>
          )}

        </div>
      </div>

    </article>
  );
}

export default function Projects() {

  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      id="projects"
      className="scroll-mt-18 border-t border-white/10
            bg-[#0d1421] py-20"
    >
      <div className="page-width">

        <h2 className="section-title">
          Featured Projects
        </h2>

        <p className="mt-3 text-slate-400">
          A selection of my academic and personal
          software engineering projects.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

        <h3 className="mt-16 text-2xl font-semibold text-white">
          More Projects
        </h3>

        <div className="mt-6 grid gap-6
                md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
