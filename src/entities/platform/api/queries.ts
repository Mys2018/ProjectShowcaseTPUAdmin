import { useQuery } from '@tanstack/react-query'
import type { PlatformCategory } from '../model/types'
import { queryKeys } from './queryKeys'
import { getPlatforms } from './requests'

export const usePlatforms = (category?: PlatformCategory) => {
  return useQuery({
    queryKey: queryKeys.list(category),
    queryFn: () => getPlatforms(category),
    staleTime: 60 * 1000
  })
}
