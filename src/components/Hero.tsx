import { motion, useReducedMotion } from 'framer-motion'

interface HeroProps {
  name?: string
  title?: string
  description?: string
  avatarUrl?: string
}

function Hero({
  name = '你好，我是 Developer',
  title = '全栈工程师 / 产品设计师',
  description = '专注于构建简洁、现代、有灵魂的 Web 产品。热爱开源，追求优雅的代码与细腻的交互体验。',
  avatarUrl = 'https://api.dicebear.com/9.x/glass/svg?seed=portfolio',
}: HeroProps) {
  const reduceMotion = useReducedMotion()
  const fade = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
        }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-24"
    >
      {/* 背景渐变光晕 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-gunmetal-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-gunmetal-400/10 blur-3xl" />
      </div>

      <div className="max-w-5xl w-full flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        {/* 左侧：文字内容 */}
        <div className="flex-1 text-center md:text-left">
          <motion.p
            {...fade(0)}
            className="mb-4 text-sm font-medium tracking-widest uppercase text-gunmetal-400"
          >
            Welcome to my portfolio
          </motion.p>
          <motion.h1
            {...fade(0.1)}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
          >
            <span className="bg-gradient-to-r from-white via-gunmetal-100 to-gunmetal-400 bg-clip-text text-transparent">
              {name}
            </span>
          </motion.h1>
          <motion.h2
            {...fade(0.2)}
            className="mt-4 text-xl sm:text-2xl md:text-3xl font-medium bg-gradient-to-r from-gunmetal-200 to-gunmetal-500 bg-clip-text text-transparent"
          >
            {title}
          </motion.h2>
          <motion.p
            {...fade(0.3)}
            className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-gunmetal-300 mx-auto md:mx-0"
          >
            {description}
          </motion.p>

          {/* 行动按钮 */}
          <motion.div
            {...fade(0.4)}
            className="mt-10 flex flex-wrap gap-4 justify-center md:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gunmetal-100 to-gunmetal-300 px-6 py-3 text-sm font-semibold text-gunmetal-950 shadow-lg shadow-gunmetal-500/20 transition hover:scale-105 hover:shadow-gunmetal-400/30"
            >
              查看作品
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-gunmetal-600 bg-gunmetal-900/40 px-6 py-3 text-sm font-semibold text-gunmetal-100 backdrop-blur transition hover:border-gunmetal-400 hover:bg-gunmetal-800/60"
            >
              联系我
            </a>
          </motion.div>
        </div>

        {/* 右侧：头像 */}
        <motion.div
          {...fade(0.15)}
          className="flex-shrink-0"
        >
          <div className="relative">
            {/* 渐变边框光圈 */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-gunmetal-300 via-gunmetal-500 to-gunmetal-700 opacity-70 blur-sm" />
            <div className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64 rounded-full overflow-hidden ring-2 ring-gunmetal-600/50 bg-gunmetal-900">
              <img
                src={avatarUrl}
                alt={`${name} 的头像`}
                loading="eager"
                width={256}
                height={256}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* 向下滚动指示器 */}
      <a
        href="#about"
        aria-label="滚动到下一部分"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gunmetal-400 hover:text-gunmetal-200 transition"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-gunmetal-400 to-transparent animate-pulse" />
      </a>
    </section>
  )
}

export default Hero
