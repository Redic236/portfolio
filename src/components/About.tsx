import { skills } from '../data/skills'
import Reveal from './Reveal'

function About() {
  return (
    <section id="about" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal as="div" className="mb-16 text-center">
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-gunmetal-400">
            About Me
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-gunmetal-100 to-gunmetal-400 bg-clip-text text-transparent">
            关于我
          </h2>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-5">
          {/* 简介 */}
          <Reveal className="md:col-span-2 space-y-4 text-gunmetal-300 leading-relaxed">
            <p>
              五年以上 Web 开发经验，专注于构建高性能、可维护的产品级应用。
            </p>
            <p>
              热爱开源与设计，相信好的代码与好的 UI 同样重要。闲暇时会写技术博客、打磨副业项目。
            </p>
            <p className="text-gunmetal-400">
              当前关注：AI 工程化、边缘计算、Web 性能优化。
            </p>
          </Reveal>

          {/* 技能 */}
          <div className="md:col-span-3 space-y-6">
            {skills.map((group, i) => (
              <Reveal key={group.category} delay={i * 0.1}>
                <h3 className="mb-3 text-sm font-semibold tracking-wider uppercase text-gunmetal-400">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-gunmetal-700/60 bg-gradient-to-br from-gunmetal-800/60 to-gunmetal-900/60 px-4 py-2 text-sm font-medium text-gunmetal-100 backdrop-blur transition hover:border-gunmetal-400/60 hover:text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
