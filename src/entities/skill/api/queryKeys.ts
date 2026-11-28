import type { SkillFilters } from '../model/types'

export const queryKeys = {
  all: ['skills'] as const,
  list: (filters: SkillFilters) => [...queryKeys.all, 'list', filters] as const
}
