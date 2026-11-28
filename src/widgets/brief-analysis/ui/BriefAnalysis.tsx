import { Link } from 'react-router-dom'
import styles from './BriefAnalysis.module.css'
import { useUsersByName } from '@/entities/user'
import { Card, ROUTES } from '@/shared'

export const BriefAnalysis = () => {
  const { data } = useUsersByName('', 0, 1)

  return (
    <Card title='Краткая аналитика' className={styles.card}>
      <div className={styles.statRow}>
        <span className={styles.label}>Всего пользователей</span>
        <span className={styles.value}>{data?.total ?? '—'}</span>
      </div>
      <Link to={ROUTES.ROLES} className={styles.link}>
        Матрица ролей и прав →
      </Link>
    </Card>
  )
}
