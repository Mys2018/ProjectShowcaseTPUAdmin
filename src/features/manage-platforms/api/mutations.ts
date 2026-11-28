import axios from 'axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createPlatform, editPlatform, platformKeys, removePlatform, type Platform } from '@/entities/platform'
import { useToastsStore } from '@/entities/toast'
import type { BackendError } from '@/shared'

const getErrorMessage = (error: Error) => {
  if (axios.isAxiosError<BackendError>(error) && error.response?.data?.msg) {
    return error.response.data.msg
  }
  return error.message
}

export const useCreatePlatform = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: (payload: Omit<Platform, 'id'>) => createPlatform(payload),
    onSuccess: (_, { name }) => {
      queryClient.invalidateQueries({ queryKey: platformKeys.all })
      showToast({ status: 'success', title: 'Успех', description: `Платформа «${name}» добавлена` })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка создания платформы', description: getErrorMessage(error) })
    }
  })
}

export const useEditPlatform = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: (platform: Platform) => editPlatform(platform.id, platform),
    onSuccess: (_, platform) => {
      queryClient.invalidateQueries({ queryKey: platformKeys.all })
      showToast({ status: 'success', title: 'Успех', description: `Платформа «${platform.name}» обновлена` })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка обновления платформы', description: getErrorMessage(error) })
    }
  })
}

export const useRemovePlatform = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: (id: string) => removePlatform(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: platformKeys.all })
      showToast({ status: 'success', title: 'Успех', description: 'Платформа удалена' })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка удаления платформы', description: getErrorMessage(error) })
    }
  })
}
