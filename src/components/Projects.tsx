import { motion, useReducedMotion } from 'framer-motion'
import { projects, type Project } from '../data/projects'
import Reveal from './Reveal'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduceMotion = useReducedMotion()
  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 32 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: {
          duration: 0.7,
          delay: (index % 2) * 0.1,
          ease: [0.16, 1, 0.3, 1] as const,
        },
      }

  return (
    <motion.article
      {...motionProps}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gunmetal-700/60 bg-gunmetal-900/40 backdrop-blur transition duration-500 hover:border-gunmetal-400/60 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gunmetal-500/10">
      {/* 截图 */}
      <div className="relative aspect-video overflow-hidden bg-gunmetal-800">
        <img
          src={project.image}
          alt={`${project.title} 截图`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gunmetal-950/80 via-gunmetal-950/20 to-transparent opacity-60 group-hover:opacity-40 transition" />
      </div>

      {/* 内容 */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold bg-gradient-to-r from-white to-gunmetal-300 bg-clip-text text-transparent">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-gunmetal-300">
          {project.description}
        </p>

        {/* 技术栈标签 */}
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

        {/* 链接 */}
        <div className="mt-6 flex items-center gap-4 border-t border-gunmetal-700/60 pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-gunmetal-100 transition hover:text-white"
            >
              在线预览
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
              源代码
              <span aria-hidden>→</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* 标题 */}
        <Reveal as="div" className="mb-16 text-center">
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-gunmetal-400">
            Selected Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-gunmetal-100 to-gunmetal-400 bg-clip-text text-transparent">
            项目展示
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gunmetal-300">
            聚焦 AI 产品、Agent 智能体与效率工具类自研项目。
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
            <h3 className="text-xl font-semibold bg-gradient-to-r from-white to-gunmetal-400 bg-clip-text text-transparent">
              作品整理中
            </h3>
            <p className="mx-auto mt-3 max-w-md text-gunmetal-300">
              首批自研项目正在打磨中，敬请期待。欢迎通过下方联系方式与我交流 AI 产品与独立开发的想法。
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-gunmetal-600 bg-gunmetal-800/60 px-5 py-2.5 text-sm font-medium text-gunmetal-100 transition hover:border-gunmetal-400 hover:bg-gunmetal-700/60"
            >
              联系交流 <span aria-hidden>→</span>
            </a>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default Projects
