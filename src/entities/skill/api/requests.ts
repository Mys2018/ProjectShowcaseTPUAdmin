import { mapSkillDto } from '../lib/mappers'
import type { Skill, SkillDto, SkillFilters } from '../model/types'
import { api, ENDPOINTS } from '@/shared'

export const getSkills = async (filters: SkillFilters = {}): Promise<Skill[]> => {
  const { query = '', roleType, offset = 0, limit = 50 } = filters
  const { data } = await api.get<SkillDto[]>(ENDPOINTS.SKILLS, {
    params: {
      query,
      ...(roleType ? { roleType } : {}),
      offset,
      limit
    }
  })
  return data.map(mapSkillDto)
}

export const createSkill = async (payload: Omit<Skill, 'id'>): Promise<string> => {
  const { data } = await api.post<{ skillId: string }>(ENDPOINTS.SKILLS, {
    skillName: payload.name,
    roleTypeId: payload.roleTypeId
  })
  return data.skillId
}

export const editSkill = async (id: string, payload: Skill): Promise<void> => {
  await api.put(ENDPOINTS.SKILL_BY_ID(id), {
    skillId: payload.id,
    skillName: payload.name,
    roleTypeId: payload.roleTypeId
  })
}

export const removeSkill = async (id: string): Promise<void> => {
  await api.delete(ENDPOINTS.SKILL_BY_ID(id))
}
