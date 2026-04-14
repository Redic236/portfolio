import { describe, expect, it } from 'vitest'
import { skills } from './skills'

describe('skills data', () => {
  it('has non-empty categories', () => {
    expect(skills.length).toBeGreaterThan(0)
    for (const group of skills) {
      expect(group.category).toBeTruthy()
      expect(group.items.length).toBeGreaterThan(0)
    }
  })

  it('has unique category names', () => {
    const names = skills.map((s) => s.category)
    expect(new Set(names).size).toBe(names.length)
  })
})
