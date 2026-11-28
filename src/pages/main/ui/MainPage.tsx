import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import styles from './MainPage.module.css'
import { useComplaints } from '@/entities/complaint'
import { ProjectSlot, useProjectsByName } from '@/entities/project'
import { useUsersByName } from '@/entities/user'
import { Card, ENDPOINTS, ROUTES, api } from '@/shared'

interface SprintDto {
  id: string
  startDate: string
  endDate: string
  isCurrent: boolean
}

const SETTINGS_LINKS = [
  { label: 'Теги и группы', to: ROUTES.SETTINGS.TAGS },
  { label: 'Навыки', to: ROUTES.SETTINGS.SKILLS },
  { label: 'Проектные роли', to: ROUTES.SETTINGS.PROJECT_ROLES },
  { label: 'Платформы', to: ROUTES.SETTINGS.PLATFORMS },
  { label: 'Партнёры', to: ROUTES.SETTINGS.PARTNERS },
  { label: 'Чекпоинты', to: ROUTES.SETTINGS.CHECKPOINTS }
]

export const MainPage = () => {
  const { data: allProjects } = useProjectsByName({ query: '', offset: 0, limit: 1 })
  const { data: pendingProjects, isLoading: isPendingLoading } = useProjectsByName({
    query: '',
    offset: 0,
    limit: 5,
    status: ['Pending'],
    sort: 'created_desc'
  })
  const { data: usersData } = useUsersByName('', 0, 1)
  const { data: complaintsData, isLoading: isComplaintsLoading } = useComplaints(0, 5)
  const { data: sprints } = useQuery({
    queryKey: ['sprints', 'current'],
    queryFn: async () => {
      const { data } = await api.get<SprintDto[]>(ENDPOINTS.SPRINTS_CURRENT)
      return data
    },
    staleTime: 5 * 60 * 1000,
    retry: false
  })

  const currentSprint = sprints?.[0]

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <div>
          <h2>Панель управления</h2>
          <p className={styles.subtitle}>Обзор витрины проектов ТПУ</p>
        </div>
        {currentSprint && (
          <div className={styles.sprintBadge}>
            <span>Текущий спринт:</span>
            <strong>
              {new Date(currentSprint.startDate).toLocaleDateString('ru-RU')} —{' '}
              {new Date(currentSprint.endDate).toLocaleDateString('ru-RU')}
            </strong>
          </div>
        )}
      </div>

      <section className={styles.kpiGrid}>
        <Link to={ROUTES.PROJECTS} className={styles.kpiLink}>
          <Card className={styles.kpiCard}>
            <span className={styles.kpiLabel}>Всего проектов</span>
            <span className={styles.kpiValue}>{allProjects?.total ?? '—'}</span>
          </Card>
        </Link>
        <Link to={`${ROUTES.PROJECTS}?status=Pending`} className={styles.kpiLink}>
          <Card className={styles.kpiCard}>
            <span className={styles.kpiLabel}>На модерации</span>
            <span className={`${styles.kpiValue} ${styles.warning}`}>{pendingProjects?.total ?? '—'}</span>
          </Card>
        </Link>
        <Link to={ROUTES.USERS} className={styles.kpiLink}>
          <Card className={styles.kpiCard}>
            <span className={styles.kpiLabel}>Пользователей</span>
            <span className={styles.kpiValue}>{usersData?.total ?? '—'}</span>
          </Card>
        </Link>
        <Link to={ROUTES.REPORTS} className={styles.kpiLink}>
          <Card className={styles.kpiCard}>
            <span className={styles.kpiLabel}>Жалоб в очереди</span>
            <span className={`${styles.kpiValue} ${styles.danger}`}>{complaintsData?.total ?? '—'}</span>
          </Card>
        </Link>
      </section>

      <div className={styles.grid}>
        <Card title='Проекты на модерации' className={styles.panel}>
          <div className={styles.list}>
            {isPendingLoading && <p className={styles.muted}>Загрузка...</p>}
            {!isPendingLoading && (pendingProjects?.projects.length ?? 0) === 0 && (
              <p className={styles.muted}>Нет проектов, ожидающих проверки</p>
            )}
            {pendingProjects?.projects.map(project => (
              <Link key={project.id} to={`/projects/${project.id}`} className={styles.itemLink}>
                <ProjectSlot project={project} isClickable />
              </Link>
            ))}
          </div>
          <Link to={ROUTES.PROJECTS} className={styles.moreLink}>
            Перейти ко всем проектам →
          </Link>
        </Card>

        <div className={styles.sideColumn}>
          <Card title='Последние жалобы' className={styles.panel}>
            <div className={styles.list}>
              {isComplaintsLoading && <p className={styles.muted}>Загрузка...</p>}
              {!isComplaintsLoading && (complaintsData?.complaints.length ?? 0) === 0 && (
                <p className={styles.muted}>Активных жалоб нет</p>
              )}
              {complaintsData?.complaints.map(complaint => (
                <div key={complaint.id} className={styles.complaintRow}>
                  <p className={styles.complaintReason}>{complaint.reason}</p>
                  <span className={styles.complaintMeta}>
                    От #{complaint.reporterId} на #{complaint.targetUserId}
                  </span>
                </div>
              ))}
            </div>
            <Link to={ROUTES.REPORTS} className={styles.moreLink}>
              Открыть модерацию жалоб →
            </Link>
          </Card>

          <Card title='Справочники'>
            <div className={styles.settingsGrid}>
              {SETTINGS_LINKS.map(item => (
                <Link key={item.to} to={item.to} className={styles.settingChip}>
                  {item.label}
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </main>
  )
}
