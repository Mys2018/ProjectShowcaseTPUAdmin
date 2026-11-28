export type Skill = {
  id: string
  name: string
  roleTypeId: string
}

export type SkillDto = {
  skillId: string
  skillName: string
  roleTypeId: string
}

export type SkillFilters = {
  query?: string
  roleType?: string
  offset?: number
  limit?: number
}
