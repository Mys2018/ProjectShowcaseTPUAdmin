import { useSearchParams } from 'react-router-dom'
import styles from './QuickActionsProjects.module.css'
import { useProjectsByName, type ProjectStatus } from '@/entities/project'
import { Card } from '@/shared'

export const QuickActionsProjects = () => {
  const [, setSearchParams] = useSearchParams()
  const { data: allData } = useProjectsByName({ query: '', offset: 0, limit: 1 })
  const { data: pendingData } = useProjectsByName({ query: '', offset: 0, limit: 1, status: ['Pending'] })
  const { data: reworkData } = useProjectsByName({ query: '', offset: 0, limit: 1, status: ['NeedsRework'] })

  const applyStatusFilter = (status?: ProjectStatus) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      if (!status) {
        next.delete('status')
      } else {
        next.set('status', status)
      }
      next.set('page', '1')
      return next
    })
  }

  return (
    <Card title='Быстрые действия' className={styles.card}>
      <div className={styles.stats}>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>Всего проектов</span>
          <span className={styles.statValue}>{allData?.total ?? '—'}</span>
        </div>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>На модерации</span>
          <span className={`${styles.statValue} ${styles.warning}`}>{pendingData?.total ?? '—'}</span>
        </div>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>На доработке</span>
          <span className={styles.statValue}>{reworkData?.total ?? '—'}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button type='button' className={styles.actionBtn} onClick={() => applyStatusFilter('Pending')}>
          Показать на модерации
        </button>
        <button type='button' className={styles.actionBtn} onClick={() => applyStatusFilter('NeedsRework')}>
          Показать на доработке
        </button>
        <button type='button' className={styles.actionBtnSecondary} onClick={() => applyStatusFilter(undefined)}>
          Сбросить фильтр статуса
        </button>
      </div>
    </Card>
  )
}
