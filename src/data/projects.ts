export interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
}

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: '个人作品集网站',
    description: '基于 React + Vite 的现代化作品集，深色枪灰主题，流畅的滚动动画与响应式布局。',
    image: '/images/projects/portfolio.webp',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'dashboard',
    title: '数据可视化仪表盘',
    description: '企业级数据分析平台，支持实时数据流、多维度图表与自定义报表导出。',
    image: '/images/projects/dashboard.webp',
    tags: ['Next.js', 'D3.js', 'PostgreSQL', 'Redis'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'ai-chat',
    title: 'AI 对话助手',
    description: '集成多模型的智能对话应用，支持流式响应、上下文记忆与插件扩展。',
    image: '/images/projects/ai-chat.webp',
    tags: ['React', 'Node.js', 'OpenAI', 'WebSocket'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'ecommerce',
    title: '电商平台',
    description: '全栈电商解决方案，包含商品管理、订单系统、支付集成与营销工具。',
    image: '/images/projects/ecommerce.webp',
    tags: ['Vue 3', 'NestJS', 'MySQL', 'Stripe'],
    liveUrl: '#',
    repoUrl: '#',
  },
]
