import axios from 'axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createSkill, editSkill, removeSkill, skillKeys, type Skill } from '@/entities/skill'
import { useToastsStore } from '@/entities/toast'
import type { BackendError } from '@/shared'

const getErrorMessage = (error: Error) => {
  if (axios.isAxiosError<BackendError>(error) && error.response?.data?.msg) {
    return error.response.data.msg
  }
  return error.message
}

export const useCreateSkill = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: (payload: Omit<Skill, 'id'>) => createSkill(payload),
    onSuccess: (_, { name }) => {
      queryClient.invalidateQueries({ queryKey: skillKeys.all })
      showToast({ status: 'success', title: 'Успех', description: `Навык «${name}» добавлен` })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка создания навыка', description: getErrorMessage(error) })
    }
  })
}

export const useEditSkill = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: (skill: Skill) => editSkill(skill.id, skill),
    onSuccess: (_, skill) => {
      queryClient.invalidateQueries({ queryKey: skillKeys.all })
      showToast({ status: 'success', title: 'Успех', description: `Навык «${skill.name}» обновлён` })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка обновления навыка', description: getErrorMessage(error) })
    }
  })
}

export const useRemoveSkill = () => {
  const queryClient = useQueryClient()
  const showToast = useToastsStore(s => s.show)

  return useMutation({
    mutationFn: (id: string) => removeSkill(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: skillKeys.all })
      showToast({ status: 'success', title: 'Успех', description: 'Навык удалён' })
    },
    onError: error => {
      showToast({ status: 'error', title: 'Ошибка удаления навыка', description: getErrorMessage(error) })
    }
  })
}
