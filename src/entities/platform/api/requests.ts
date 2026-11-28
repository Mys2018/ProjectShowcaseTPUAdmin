import { mapPlatformGroupDto } from '../lib/mappers'
import type { Platform, PlatformCategory, PlatformCategoryDto, PlatformGroup } from '../model/types'
import { api, ENDPOINTS } from '@/shared'

export const getPlatforms = async (category?: PlatformCategory): Promise<PlatformGroup[]> => {
  const { data } = await api.get<PlatformCategoryDto[]>(ENDPOINTS.PLATFORMS, {
    params: category ? { category } : undefined
  })
  return data.map(mapPlatformGroupDto)
}

export const createPlatform = async (payload: Omit<Platform, 'id'>): Promise<string> => {
  const { data } = await api.post<{ platformId: string }>(ENDPOINTS.PLATFORMS, payload)
  return data.platformId
}

export const editPlatform = async (id: string, payload: Platform): Promise<void> => {
  await api.put(ENDPOINTS.PLATFORM_BY_ID(id), {
    platformId: payload.id,
    name: payload.name,
    category: payload.category
  })
}

export const removePlatform = async (id: string): Promise<void> => {
  await api.delete(ENDPOINTS.PLATFORM_BY_ID(id))
}
