import type { Project } from "../_data/portfolio";

type ProyectosProps = {
  projects: Project[];
};

export default function Proyectos({ projects }: ProyectosProps) {
  return (
    <section id="proyectos" className="reveal reveal-delay-1">
      <div className="flex flex-col gap-3">
        <p className="hud-label">Proyectos destacados</p>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {projects.map((project) => {
          const caseStudyFields = [
            ["Objetivo", project.caseStudy.objective],
            ["Equipo", project.caseStudy.team],
            ["Duración", project.caseStudy.duration],
            ["Mi aporte", project.caseStudy.contribution],
            ["Reto", project.caseStudy.challenge],
            ["Solución", project.caseStudy.solution],
          ].filter(([, value]) => value.trim());

          return (
            <article
              key={project.title}
              className="project-card panel flex h-full flex-col gap-6 rounded-2xl p-6"
            >
              <div>
                <h3 className="text-lg font-semibold uppercase tracking-[0.18em]">
                  {project.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--accent)]">
                  {project.role}
                </p>
              </div>
              <p className="text-sm leading-6 text-[color:var(--muted)]">
                {project.description}
              </p>
              {caseStudyFields.length > 0 ? (
                <dl className="project-case-study space-y-3">
                  {caseStudyFields.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {project.trailer ? (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
                  <video
                    className="aspect-video w-full object-cover"
                    controls
                    preload="metadata"
                    src={project.trailer}
                  />
                </div>
              ) : null}
              {project.link ? (
                <a
                  className="project-link text-xs uppercase tracking-[0.3em] text-[color:var(--accent)] transition hover:text-[color:var(--accent-strong)]"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver repositorio
                </a>
              ) : null}
              <div className="mt-auto flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="neo-tag rounded-full px-3 py-1 text-[0.6rem]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
