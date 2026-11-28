import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './ReportsPage.module.css'
import { useResolveComplaint } from '@/features/manage-complaints'
import { useComplaints, type ComplaintStatus } from '@/entities/complaint'
import { Card, ConfirmModal, Pagination, Spinner, useQueryFilters } from '@/shared'

const STATUS_LABELS: Record<ComplaintStatus, string> = {
  Pending: 'Ожидает решения',
  Resolved: 'Удовлетворена',
  Dismissed: 'Отклонена'
}

export const ReportsPage = () => {
  const { page, setPage, limit, offset } = useQueryFilters()
  const { data, isLoading, isError } = useComplaints(offset, limit)
  const { mutate: resolveMutate, isPending } = useResolveComplaint()

  const [pendingAction, setPendingAction] = useState<{
    id: string
    status: Exclude<ComplaintStatus, 'Pending'>
  } | null>(null)

  const complaints = data?.complaints ?? []
  const total = data?.total ?? 0
  const totalPages = Math.ceil(total / limit) || 1

  const handleConfirm = () => {
    if (!pendingAction) return
    resolveMutate(pendingAction, {
      onSettled: () => setPendingAction(null)
    })
  }

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h2>Модерация жалоб</h2>
        <span className={styles.counter}>Всего: {total}</span>
      </div>

      {isLoading && (
        <div className={styles.centerState}>
          <Spinner />
        </div>
      )}

      {isError && (
        <Card>
          <p className={styles.errorText}>Не удалось загрузить список жалоб. Проверьте права модератора или повторите позже.</p>
        </Card>
      )}

      {!isLoading && !isError && complaints.length === 0 && (
        <Card>
          <div className={styles.emptyState}>
            <h4>Новых жалоб нет — всё спокойно</h4>
            <p>Когда пользователи отправят жалобу, она появится в этой очереди.</p>
          </div>
        </Card>
      )}

      <div className={styles.list}>
        {complaints.map(complaint => (
          <Card key={complaint.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.meta}>
                <span className={`${styles.status} ${styles[complaint.status]}`}>
                  {STATUS_LABELS[complaint.status]}
                </span>
                <span className={styles.date}>{complaint.createdAt.toLocaleString('ru-RU')}</span>
              </div>
              <span className={styles.id}>#{complaint.id}</span>
            </div>

            <p className={styles.reason}>{complaint.reason}</p>

            <div className={styles.cardBottom}>
              <div className={styles.users}>
                <span>
                  От:{' '}
                  <Link to={`/user/${complaint.reporterId}`} className={styles.userLink}>
                    Пользователь #{complaint.reporterId}
                  </Link>
                </span>
                <span>
                  На:{' '}
                  <Link to={`/user/${complaint.targetUserId}`} className={styles.userLink}>
                    Пользователь #{complaint.targetUserId}
                  </Link>
                </span>
              </div>

              {complaint.status === 'Pending' && (
                <div className={styles.actions}>
                  <button
                    type='button'
                    className={styles.resolveBtn}
                    onClick={() => setPendingAction({ id: complaint.id, status: 'Resolved' })}
                  >
                    Удовлетворить
                  </button>
                  <button
                    type='button'
                    className={styles.dismissBtn}
                    onClick={() => setPendingAction({ id: complaint.id, status: 'Dismissed' })}
                  >
                    Отклонить
                  </button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {totalPages > 1 && <Pagination currentPage={page} totalPages={totalPages} onPageSelect={setPage} />}

      <ConfirmModal
        isOpened={pendingAction !== null}
        isPending={isPending}
        text={
          pendingAction?.status === 'Resolved'
            ? 'Удовлетворить жалобу? Она будет помечена как решённая.'
            : 'Отклонить жалобу?'
        }
        onSubmit={handleConfirm}
        onReject={() => setPendingAction(null)}
      />
    </main>
  )
}
