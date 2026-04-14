export interface SkillGroup {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    category: '前端',
    items: ['HTML / CSS', 'JavaScript', 'TypeScript', 'Vue', 'Angular'],
  },
  {
    category: '后端',
    items: ['Python', 'Node.js', 'SQL / MySQL'],
  },
  {
    category: '产品工具',
    items: ['Axure', 'Figma', '需求分析', '产品规划'],
  },
]
