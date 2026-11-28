import { useQuery } from '@tanstack/react-query'
import { queryKeys } from './queryKeys'
import { getComplaints } from './requests'

export const useComplaints = (offset: number, limit: number) => {
  return useQuery({
    queryKey: queryKeys.list({ offset, limit }),
    queryFn: () => getComplaints(offset, limit),
    staleTime: 30 * 1000
  })
}
