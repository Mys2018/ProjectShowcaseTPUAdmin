import axios from 'axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { complaintKeys, resolveComplaint, type ComplaintStatus } from '@/entities/complaint'
import { useToastsStore } from '@/entities/toast'
import type { BackendError } from '@/shared'

export const useResolveComplaint = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Exclude<ComplaintStatus, 'Pending'> }) => resolveComplaint(id, status),
    onSuccess: (_, { status }) => {
      queryClient.invalidateQueries({ queryKey: complaintKeys.all })
      showToast({
        status: 'success',
        title: 'Успех',
        description: status === 'Resolved' ? 'Жалоба удовлетворена' : 'Жалоба отклонена'
      })
    },
    onError: error => {
      const msg = axios.isAxiosError<BackendError>(error) && error.response?.data?.msg ? error.response.data.msg : error.message
      showToast({ status: 'error', title: 'Ошибка', description: msg })
    }
  })
}
