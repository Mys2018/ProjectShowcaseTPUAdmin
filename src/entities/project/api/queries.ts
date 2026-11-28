import { useQuery } from '@tanstack/react-query'
import type { ProjectFilters } from '../model/types'
import { queryKeys } from './queryKeys'
import { getProjectById, getProjectReview, getProjects, getUserProjects } from './requests'

export const useProjects = (filters: ProjectFilters) => {
  return useQuery({
    queryKey: queryKeys.list(filters),
    queryFn: () => getProjects(filters),
    staleTime: 60 * 1000
  })
}

export const useUserProjects = (userId: string, filters: { query: string; offset: number; limit: number }) => {
  return useQuery({
    queryKey: queryKeys.userList(userId, filters),
    queryFn: () => getUserProjects(userId, filters),
    staleTime: 60 * 1000
  })
}

export const useProjectById = (projectId: string) => {
  return useQuery({
    queryKey: queryKeys.detail(projectId),
    queryFn: () => getProjectById(projectId),
    enabled: !!projectId,
    staleTime: 30 * 1000
  })
}

export const useProjectReview = (projectId: string) => {
  return useQuery({
    queryKey: queryKeys.review(projectId),
    queryFn: () => getProjectReview(projectId),
    enabled: !!projectId,
    staleTime: 30 * 1000
  })
}
