import { useQuery } from '@tanstack/react-query'
import type { SkillFilters } from '../model/types'
import { queryKeys } from './queryKeys'
import { getSkills } from './requests'

export const useSkills = (filters: SkillFilters = {}) => {
  return useQuery({
    queryKey: queryKeys.list(filters),
    queryFn: () => getSkills(filters),
    staleTime: 60 * 1000
  })
}
