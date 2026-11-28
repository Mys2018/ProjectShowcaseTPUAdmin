import axios from 'axios'
import { mapProjectDto } from '../lib/mappers'
import type { ModeratorComment, Project, ProjectDto, ProjectFilters, ProjectStatus } from '../model/types'
import type { GetProjectsResponse } from './types'
import { api, ENDPOINTS } from '@/shared'

export async function getProjects(filters: ProjectFilters): Promise<{ projects: Project[]; total: number }> {
  const { query: q, offset, limit, status, projectType, sort } = filters
  const { data } = await api.get<GetProjectsResponse>(ENDPOINTS.PROJECTS, {
    params: {
      ...(q ? { q } : {}),
      offset,
      limit,
      ...(status && status.length > 0 ? { status } : {}),
      ...(projectType && projectType.length > 0 ? { projectType } : {}),
      ...(sort ? { sort } : {})
    },
    paramsSerializer: { indexes: null }
  })
  return { projects: (data.hits ?? []).map(mapProjectDto), total: data.total }
}

export async function getUserProjects(
  userId: string,
  filters: { query: string; offset: number; limit: number }
): Promise<{ projects: Project[]; total: number }> {
  const { query: q, ...params } = filters
  const { data } = await api.get<GetProjectsResponse>(ENDPOINTS.PROJECTS, {
    params: { ...(q ? { q } : {}), ...params, userId },
    paramsSerializer: { indexes: null }
  })
  return { projects: (data.hits ?? []).map(mapProjectDto), total: data.total }
}

export async function getProjectById(projectId: string): Promise<Project> {
  const { data } = await api.get<ProjectDto>(ENDPOINTS.PROJECT_BY_ID(projectId))
  return mapProjectDto(data)
}

export async function getProjectReview(projectId: string): Promise<ModeratorComment | null> {
  try {
    const { data } = await api.get<ModeratorComment>(ENDPOINTS.PROJECT_REVIEW(projectId))
    return data
  } catch (error) {
    if (axios.isAxiosError(error) && (error.response?.status === 404 || error.response?.status === 422)) {
      return null
    }
    throw error
  }
}

export async function updateProjectStatus(projectId: string, status: ProjectStatus, comment?: string): Promise<void> {
  await api.post(ENDPOINTS.PROJECT_STATUS(projectId, status), comment ? { comment } : {})
}

export async function toggleProjectPromoted(projectId: string, isPromoted: boolean): Promise<void> {
  await api.patch(ENDPOINTS.PROJECT_PROMOTED(projectId), { isPromoted })
}

export async function deleteProject(projectId: string): Promise<void> {
  await api.delete(ENDPOINTS.PROJECT_BY_ID(projectId))
}

export async function unblockProject(projectId: string): Promise<void> {
  await api.post(ENDPOINTS.PROJECT_UNBLOCK(projectId))
}
