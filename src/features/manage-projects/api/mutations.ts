import axios from 'axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  deleteProject,
  projectKeys,
  toggleProjectPromoted,
  unblockProject,
  updateProjectStatus,
  type ProjectStatus
} from '@/entities/project'
import { useToastsStore } from '@/entities/toast'
import type { BackendError } from '@/shared'

const getErrorMessage = (error: Error) => {
  if (axios.isAxiosError<BackendError>(error) && error.response?.data?.msg) {
    return error.response.data.msg
  }
  return error.message
}

export const useUpdateProjectStatus = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: ({ projectId, status, comment }: { projectId: string; status: ProjectStatus; comment?: string }) =>
      updateProjectStatus(projectId, status, comment),
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.all })
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId) })
      queryClient.invalidateQueries({ queryKey: projectKeys.review(projectId) })
      showToast({ status: 'success', title: 'Успех', description: 'Статус проекта обновлён' })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка смены статуса', description: getErrorMessage(error) })
    }
  })
}

export const useToggleProjectPromoted = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: ({ projectId, isPromoted }: { projectId: string; isPromoted: boolean }) =>
      toggleProjectPromoted(projectId, isPromoted),
    onSuccess: (_, { projectId, isPromoted }) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.all })
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId) })
      showToast({
        status: 'success',
        title: 'Успех',
        description: isPromoted ? 'Проект добавлен в промо' : 'Проект убран из промо'
      })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка обновления промо', description: getErrorMessage(error) })
    }
  })
}

export const useDeleteProject = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: (projectId: string) => deleteProject(projectId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.all })
      showToast({ status: 'success', title: 'Успех', description: 'Проект удалён' })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка удаления проекта', description: getErrorMessage(error) })
    }
  })
}

export const useUnblockProject = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: (projectId: string) => unblockProject(projectId),
    onSuccess: (_, projectId) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId) })
      showToast({ status: 'success', title: 'Успех', description: 'Табель проекта временно разблокирован' })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка разблокировки', description: getErrorMessage(error) })
    }
  })
}
