import type { PlatformCategory } from '../model/types'

export const queryKeys = {
  all: ['platforms'] as const,
  list: (category?: PlatformCategory) => [...queryKeys.all, 'list', category ?? 'all'] as const
}
