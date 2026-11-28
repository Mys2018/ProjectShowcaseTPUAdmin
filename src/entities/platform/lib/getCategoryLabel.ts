import type { PlatformCategory } from '../model/types'
import { assertNever } from '@/shared'

export const PLATFORM_CATEGORIES: PlatformCategory[] = ['Repository', 'TaskTracker', 'OtherPlatforms']

export const getPlatformCategoryLabel = (category: PlatformCategory): string => {
  switch (category) {
    case 'Repository':
      return 'Репозитории'
    case 'TaskTracker':
      return 'Таск-трекеры'
    case 'OtherPlatforms':
      return 'Другие платформы'
    default:
      return assertNever(category)
  }
}
