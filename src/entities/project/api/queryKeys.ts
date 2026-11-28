import type { ProjectFilters } from '../model/types'

export const queryKeys = {
  all: ['projects'] as const,
  lists: () => [...queryKeys.all, 'list'] as const,
  list: (params: ProjectFilters) => [...queryKeys.lists(), params] as const,
  details: () => [...queryKeys.all, 'detail'] as const,
  detail: (projectId: string) => [...queryKeys.details(), projectId] as const,
  review: (projectId: string) => [...queryKeys.detail(projectId), 'review'] as const,
  user: (userId: string) => [...queryKeys.all, 'user', userId] as const,
  userList: (userId: string, params: { query: string; offset: number; limit: number }) => [...queryKeys.user(userId), params] as const
}
