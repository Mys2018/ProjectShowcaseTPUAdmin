import type { Platform, PlatformCategoryDto, PlatformDto, PlatformGroup } from '../model/types'

export const mapPlatformDto = (dto: PlatformDto): Platform => ({
  id: dto.platformId,
  name: dto.name,
  category: dto.category
})

export const mapPlatformGroupDto = (dto: PlatformCategoryDto): PlatformGroup => ({
  category: dto.category,
  platforms: (dto.platforms ?? []).map(mapPlatformDto)
})
