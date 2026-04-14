import { projects, type Project } from '../data/projects'
import { useI18n } from '../i18n/useI18n'
import Reveal from './Reveal'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t, format } = useI18n()

  return (
    <Reveal
      as="article"
      delay={(index % 2) * 100}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gunmetal-700/60 bg-gunmetal-900/40 backdrop-blur transition duration-500 hover:border-gunmetal-400/60 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gunmetal-500/10"
    >
      <div className="relative aspect-video overflow-hidden bg-gunmetal-800">
        <img
          src={project.image}
          alt={format(t.projects.screenshotAlt, { title: project.title })}
          loading="lazy"
          decoding="async"
          width={800}
          height={450}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gunmetal-950/80 via-gunmetal-950/20 to-transparent opacity-60 group-hover:opacity-40 transition" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold bg-gradient-to-r from-gunmetal-50 to-gunmetal-300 bg-clip-text text-transparent">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-gunmetal-300">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-gunmetal-600/60 bg-gunmetal-800/60 px-3 py-1 text-xs font-medium text-gunmetal-200"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-4 border-t border-gunmetal-700/60 pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-gunmetal-100 transition hover:text-gunmetal-50"
            >
              {t.projects.linkLive}
              <span aria-hidden>↗</span>
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-gunmetal-400 transition hover:text-gunmetal-100"
            >
              {t.projects.linkRepo}
              <span aria-hidden>→</span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}

function Projects() {
  const { t } = useI18n()

  return (
    <section id="projects" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal as="div" className="mb-16 text-center">
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-gunmetal-400">
            {t.projects.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-gunmetal-50 via-gunmetal-100 to-gunmetal-400 bg-clip-text text-transparent">
            {t.projects.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gunmetal-300">
            {t.projects.description}
          </p>
        </Reveal>

        {projects.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        ) : (
          <Reveal className="rounded-2xl border border-dashed border-gunmetal-700/60 bg-gunmetal-900/30 p-12 text-center backdrop-blur">
            <p className="text-4xl mb-4">🚧</p>
            <h3 className="text-xl font-semibold bg-gradient-to-r from-gunmetal-50 to-gunmetal-400 bg-clip-text text-transparent">
              {t.projects.emptyTitle}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-gunmetal-300">
              {t.projects.emptyDescription}
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-gunmetal-600 bg-gunmetal-800/60 px-5 py-2.5 text-sm font-medium text-gunmetal-100 transition hover:border-gunmetal-400 hover:bg-gunmetal-700/60"
            >
              {t.projects.emptyCta} <span aria-hidden>→</span>
            </a>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default Projects
