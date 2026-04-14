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
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-gunmetal-50 via-gunmetal-100 to-gunmetal-400 bg-clip-text text-transparent">
            关于我
          </h2>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-5">
          {/* 简介 */}
          <Reveal className="md:col-span-2 space-y-4 text-gunmetal-300 leading-relaxed">
            <p>
              兼具完整产品闭环思维与独立开发实战能力，熟悉需求分析、产品规划、原型设计、功能开发全流程。
            </p>
            <p>
              擅长平衡体验、商业逻辑与技术实现，专注 AI 产品、效率工具类自研项目，拒绝空想，让每一个想法都能切实落地。
            </p>
            <p className="text-gunmetal-400">
              当前关注：大模型应用 · Agent 智能体 · 全链路落地 · 轻量化开发 · SaaS 产品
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
                      className="rounded-lg border border-gunmetal-700/60 bg-gradient-to-br from-gunmetal-800/60 to-gunmetal-900/60 px-4 py-2 text-sm font-medium text-gunmetal-100 backdrop-blur transition hover:border-gunmetal-400/60 hover:text-gunmetal-50"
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
