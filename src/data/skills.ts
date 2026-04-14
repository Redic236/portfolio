export interface SkillGroup {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    category: '前端',
    items: ['React', 'Vue 3', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    category: '后端',
    items: ['Node.js', 'NestJS', 'Python', 'PostgreSQL', 'Redis', 'GraphQL'],
  },
  {
    category: '工具与平台',
    items: ['Git', 'Docker', 'Vite', 'Vercel', 'AWS', 'Figma'],
  },
]
