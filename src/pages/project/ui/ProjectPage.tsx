import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import styles from './ProjectPage.module.css'
import {
  useDeleteProject,
  useToggleProjectPromoted,
  useUnblockProject,
  useUpdateProjectStatus
} from '@/features/manage-projects'
import {
  PROJECT_STATUSES,
  getStatusTranslation,
  getTypeTranslation,
  useProjectById,
  useProjectReview,
  type CaseProjectPrdDto,
  type ProjectStatus,
  type RealProjectPrdDto,
  type StudyProjectPrdDto
} from '@/entities/project'
import { AgreeButton, Card, ChevronLeftIcon, ConfirmModal, ROUTES, Spinner } from '@/shared'

const COMMENT_REQUIRED_STATUSES: ProjectStatus[] = ['NeedsRework', 'Rejected']

export function ProjectPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data: project, isLoading, isError } = useProjectById(id ?? '')
  const { data: review } = useProjectReview(id ?? '')

  const { mutate: updateStatus, isPending: isStatusPending } = useUpdateProjectStatus()
  const { mutate: togglePromoted, isPending: isPromotePending } = useToggleProjectPromoted()
  const { mutate: unblockMutate, isPending: isUnblockPending } = useUnblockProject()
  const { mutate: deleteMutate, isPending: isDeletePending } = useDeleteProject()

  const [targetStatus, setTargetStatus] = useState<ProjectStatus>('Pending')
  const [comment, setComment] = useState('')
  const [unblockConfirmOpen, setUnblockConfirmOpen] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)

  useEffect(() => {
    if (project) {
      setTargetStatus(project.status)
    }
  }, [project])

  if (!id) return <h2>Проект не найден</h2>
  if (isLoading) {
    return (
      <div className={styles.centerState}>
        <Spinner />
      </div>
    )
  }
  if (isError || !project) {
    return (
      <div className={styles.centerState}>
        <h3>Не удалось загрузить проект</h3>
        <Link to={ROUTES.PROJECTS} className={styles.backLink}>
          <ChevronLeftIcon /> К списку проектов
        </Link>
      </div>
    )
  }

  const requiresComment = COMMENT_REQUIRED_STATUSES.includes(targetStatus)
  const canSubmitStatus = targetStatus !== project.status && (!requiresComment || comment.trim().length > 0)

  const handleStatusSubmit = (e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault()
    if (!canSubmitStatus) return
    updateStatus(
      { projectId: project.id, status: targetStatus, comment: comment.trim() || undefined },
      { onSuccess: () => setComment('') }
    )
  }

  const handleDelete = () => {
    deleteMutate(project.id, {
      onSuccess: () => {
        setDeleteConfirmOpen(false)
        navigate(ROUTES.PROJECTS, { replace: true })
      },
      onError: () => setDeleteConfirmOpen(false)
    })
  }

  const handleUnblock = () => {
    unblockMutate(project.id, {
      onSettled: () => setUnblockConfirmOpen(false)
    })
  }

  const renderPrd = () => {
    if (project.type === 'Study') {
      const prd = project.prdMeta as StudyProjectPrdDto
      return (
        <div className={styles.prdGrid}>
          <div className={styles.prdBlock}>
            <span className={styles.label}>Цель проекта</span>
            <p>{prd.projectGoal || '—'}</p>
          </div>
          <div className={styles.prdBlock}>
            <span className={styles.label}>Предпосылки</span>
            <p>{prd.prerequisites || '—'}</p>
          </div>
          {prd.keyFunctionality && prd.keyFunctionality.length > 0 && (
            <div className={styles.prdBlock}>
              <span className={styles.label}>Ключевая функциональность</span>
              <ul className={styles.bulletList}>
                {prd.keyFunctionality.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )
    }

    if (project.type === 'Case') {
      const prd = project.prdMeta as CaseProjectPrdDto
      return (
        <div className={styles.prdGrid}>
          <div className={styles.prdBlock}>
            <span className={styles.label}>Постановка проблемы</span>
            <p>{prd.problemStatement || '—'}</p>
          </div>
          <div className={styles.prdBlock}>
            <span className={styles.label}>Цель проекта</span>
            <p>{prd.projectGoal || '—'}</p>
          </div>
          <div className={styles.prdBlock}>
            <span className={styles.label}>Предпосылки</span>
            <p>{prd.prerequisites || '—'}</p>
          </div>
          {prd.functional && prd.functional.length > 0 && (
            <div className={styles.prdBlock}>
              <span className={styles.label}>Функциональные требования</span>
              <ul className={styles.bulletList}>
                {prd.functional.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )
    }

    const prd = project.prdMeta as RealProjectPrdDto
    return (
      <div className={styles.prdGrid}>
        <div className={styles.prdBlock}>
          <span className={styles.label}>Бизнес-цель</span>
          <p>{prd.businessGoal || '—'}</p>
        </div>
        <div className={styles.prdBlock}>
          <span className={styles.label}>Видение продукта</span>
          <p>{prd.productVision || '—'}</p>
        </div>
        <div className={styles.prdBlock}>
          <span className={styles.label}>Цель проекта</span>
          <p>{prd.projectGoal || '—'}</p>
        </div>
        {prd.businessMetrics && prd.businessMetrics.length > 0 && (
          <div className={styles.prdBlock}>
            <span className={styles.label}>Бизнес-метрики</span>
            <ul className={styles.bulletList}>
              {prd.businessMetrics.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {prd.functional && prd.functional.length > 0 && (
          <div className={styles.prdBlock}>
            <span className={styles.label}>Функциональные требования</span>
            <ul className={styles.bulletList}>
              {prd.functional.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }

  const allPlatformLinks = [
    ...(project.repository ?? []).map(p => ({ ...p, kind: 'Репозиторий' })),
    ...(project.taskTracker ?? []).map(p => ({ ...p, kind: 'Таск-трекер' })),
    ...(project.otherPlatforms ?? []).map(p => ({ ...p, kind: 'Платформа' }))
  ]

  return (
    <main className={styles.main}>
      <div className={styles.topBar}>
        <Link to={ROUTES.PROJECTS} className={styles.backLink}>
          <ChevronLeftIcon className={styles.backIcon} />
          Назад к проектам
        </Link>
        <span className={styles.projectId}>ID: {project.id}</span>
      </div>

      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h2>{project.meta.title}</h2>
          {project.isPromoted && <span className={styles.promotedBadge}>★ Промо</span>}
        </div>
        <div className={styles.metaBar}>
          <span className={`${styles.statusBadge} ${styles[project.status]}`}>{getStatusTranslation(project.status)}</span>
          <span className={styles.pill}>{getTypeTranslation(project.type)}</span>
          <span className={styles.pill}>Партнёр: {project.partner.name}</span>
          <Link to={`/user/${project.ownerId}`} className={styles.ownerLink}>
            Автор (ID {project.ownerId})
          </Link>
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.primaryColumn}>
          <Card title='Описание проекта'>
            <p className={styles.description}>{project.meta.description || 'Описание не заполнено'}</p>
            <div className={styles.tagsRow}>
              <span className={styles.primaryTag}>{project.primaryTag.name}</span>
              {project.tags?.map(tag => (
                <span key={tag.id} className={styles.tag}>
                  {tag.name}
                </span>
              ))}
            </div>
          </Card>

          <Card title='Детали проекта (PRD)'>{renderPrd()}</Card>

          {project.roles && project.roles.length > 0 && (
            <Card title='Роли в команде'>
              <div className={styles.rolesList}>
                {project.roles.map(role => (
                  <div key={role.roleId} className={styles.roleItem}>
                    <div className={styles.roleHead}>
                      <strong>{role.roleType.name}</strong>
                      <span className={styles.rolePlaces}>
                        Занято: {role.studentIds.length} / {role.placesCount} (мин. {role.minPlacesCount})
                      </span>
                    </div>
                    {role.skills.length > 0 && (
                      <div className={styles.tagsRow}>
                        {role.skills.map(skill => (
                          <span key={skill.skillId} className={styles.tag}>
                            {skill.skillName}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {project.checkpointGroup.checkpoints.length > 0 && (
            <Card title={`Чекпоинты — ${project.checkpointGroup.title}`}>
              <div className={styles.checkpointsList}>
                {project.checkpointGroup.checkpoints.map((cp, idx) => (
                  <div key={idx} className={styles.checkpointRow}>
                    <span>{cp.title}</span>
                    <span className={styles.date}>{cp.deadline.toLocaleDateString('ru-RU')}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {allPlatformLinks.length > 0 && (
            <Card title='Платформы и ссылки'>
              <div className={styles.checkpointsList}>
                {allPlatformLinks.map((item, idx) => (
                  <div key={idx} className={styles.checkpointRow}>
                    <span>
                      {item.kind}: <strong>{item.name}</strong>
                    </span>
                    <a href={item.url} target='_blank' rel='noreferrer' className={styles.externalLink}>
                      {item.url}
                    </a>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        <aside className={styles.sidebar}>
          <Card title='Модерация статуса'>
            {review?.comment && (
              <div className={styles.reviewBox}>
                <span className={styles.label}>Последний комментарий модератора</span>
                <p>{review.comment}</p>
              </div>
            )}

            <form className={styles.form} onSubmit={handleStatusSubmit}>
              <label className={styles.fieldLabel}>
                Новый статус
                <select
                  className={styles.select}
                  value={targetStatus}
                  onChange={e => setTargetStatus(e.target.value as ProjectStatus)}
                >
                  {PROJECT_STATUSES.map(st => (
                    <option key={st} value={st}>
                      {getStatusTranslation(st)}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.fieldLabel}>
                Комментарий {requiresComment ? '(обязательно)' : '(опционально)'}
                <textarea
                  className={styles.textarea}
                  rows={3}
                  placeholder={requiresComment ? 'Укажите причину доработки или отклонения...' : 'Комментарий к смене статуса...'}
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                />
              </label>

              <AgreeButton disabled={!canSubmitStatus} isLoading={isStatusPending}>
                Применить статус
              </AgreeButton>
            </form>
          </Card>

          <Card title='Управление проектом'>
            <div className={styles.manageActions}>
              <button
                type='button'
                disabled={isPromotePending}
                className={project.isPromoted ? styles.secondaryBtn : styles.primaryOutlineBtn}
                onClick={() => togglePromoted({ projectId: project.id, isPromoted: !project.isPromoted })}
              >
                {project.isPromoted ? 'Убрать из промо' : 'Продвигать на витрине'}
              </button>

              <button
                type='button'
                disabled={isUnblockPending}
                className={styles.secondaryBtn}
                onClick={() => setUnblockConfirmOpen(true)}
              >
                Разблокировать табель
              </button>

              <button
                type='button'
                disabled={isDeletePending}
                className={styles.dangerBtn}
                onClick={() => setDeleteConfirmOpen(true)}
              >
                Удалить проект
              </button>
            </div>
          </Card>
        </aside>
      </div>

      <ConfirmModal
        isOpened={unblockConfirmOpen}
        isPending={isUnblockPending}
        text='Временно разблокировать табель этого проекта для заполнения часов?'
        onSubmit={handleUnblock}
        onReject={() => setUnblockConfirmOpen(false)}
      />

      <ConfirmModal
        isOpened={deleteConfirmOpen}
        isPending={isDeletePending}
        text={`Удалить проект «${project.meta.title}» без возможности восстановления?`}
        onSubmit={handleDelete}
        onReject={() => setDeleteConfirmOpen(false)}
      />
    </main>
  )
}
