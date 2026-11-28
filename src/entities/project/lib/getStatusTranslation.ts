import type { ProjectStatus } from '../model/types'
import { assertNever } from '@/shared'

export const PROJECT_STATUSES: ProjectStatus[] = [
  'Pending',
  'NeedsRework',
  'Recruiting',
  'RecruitmentCompleted',
  'InProgress',
  'Completed',
  'Rejected',
  'NotImplemented'
]

export const getStatusTranslation = (status: ProjectStatus) => {
  switch (status) {
    case 'Pending':
      return 'На модерации'
    case 'NeedsRework':
      return 'На доработке'
    case 'Recruiting':
      return 'Набор команды'
    case 'RecruitmentCompleted':
      return 'Набор завершён'
    case 'InProgress':
      return 'В работе'
    case 'Completed':
      return 'Завершён'
    case 'Rejected':
      return 'Отклонён'
    case 'NotImplemented':
      return 'Не реализован'
    default:
      return assertNever(status)
  }
}
