import { Link, useSearchParams } from 'react-router-dom'
import styles from './ProjectsList.module.css'
import {
  PROJECT_STATUSES,
  ProjectSlot,
  getStatusTranslation,
  useProjectsByName,
  type ProjectSort,
  type ProjectStatus,
  type ProjectType
} from '@/entities/project'
import { Pagination, ScrollableList, SearchInput, useQueryFilters, useQuerySync } from '@/shared'

const PROJECT_TYPES: { value: ProjectType; label: string }[] = [
  { value: 'Study', label: 'Учебный' },
  { value: 'Case', label: 'Кейсовый' },
  { value: 'Real', label: 'Реальный' }
]

const SORT_OPTIONS: { value: ProjectSort; label: string }[] = [
  { value: 'relevance', label: 'По релевантности' },
  { value: 'created_desc', label: 'Сначала новые' },
  { value: 'created_asc', label: 'Сначала старые' }
]

const ProjectsList = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { page, setPage, limit, offset, query, setQuery } = useQueryFilters()
  const [localQuery, setLocalQuery] = useQuerySync(query, setQuery)

  const selectedStatus = (searchParams.get('status') as ProjectStatus | null) || undefined
  const selectedType = (searchParams.get('type') as ProjectType | null) || undefined
  const selectedSort = (searchParams.get('sort') as ProjectSort | null) || 'relevance'

  const setFilterParam = (key: string, value: string | undefined) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      if (!value) {
        next.delete(key)
      } else {
        next.set(key, value)
      }
      next.set('page', '1')
      return next
    })
  }

  const { data, isSuccess, isLoading, isError } = useProjectsByName({
    query: query.toLowerCase(),
    offset,
    limit,
    status: selectedStatus ? [selectedStatus] : undefined,
    projectType: selectedType ? [selectedType] : undefined,
    sort: selectedSort
  })
  const { projects, total } = data || { projects: [], total: 0 }

  const totalPages = Math.ceil(total / limit) || 1

  return (
    <div className={styles.container}>
      <SearchInput
        value={localQuery}
        onChange={e => setLocalQuery(e.target.value)}
        onClear={() => setLocalQuery('')}
        placeholder={'Найти проект...'}
      />

      <div className={styles.controls}>
        <div className={styles.chips}>
          <button
            type='button'
            className={`${styles.chip} ${!selectedStatus ? styles.chipActive : ''}`}
            onClick={() => setFilterParam('status', undefined)}
          >
            Все
          </button>
          {PROJECT_STATUSES.map(status => (
            <button
              key={status}
              type='button'
              className={`${styles.chip} ${selectedStatus === status ? styles.chipActive : ''}`}
              onClick={() => setFilterParam('status', selectedStatus === status ? undefined : status)}
            >
              {getStatusTranslation(status)}
            </button>
          ))}
        </div>

        <div className={styles.selectRow}>
          <select
            className={styles.select}
            value={selectedType ?? ''}
            onChange={e => setFilterParam('type', e.target.value || undefined)}
            aria-label='Фильтр по типу проекта'
          >
            <option value=''>Все типы</option>
            {PROJECT_TYPES.map(t => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>

          <select
            className={styles.select}
            value={selectedSort}
            onChange={e => setFilterParam('sort', e.target.value)}
            aria-label='Сортировка проектов'
          >
            {SORT_OPTIONS.map(s => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ScrollableList>
        {isLoading && <h3 className={styles.placeholder}>Загрузка...</h3>}
        {isError && <h3 className={styles.placeholder}>Произошла ошибка :P</h3>}
        {isSuccess && projects.length === 0 ? (
          <h3 className={styles.placeholder}>Ничего не нашлось!</h3>
        ) : (
          projects.map(project => (
            <Link key={project.id} to={`/projects/${project.id}`} className={styles.link}>
              <ProjectSlot project={project} isClickable />
            </Link>
          ))
        )}
      </ScrollableList>
      {totalPages !== 1 && <Pagination currentPage={page} totalPages={totalPages} onPageSelect={setPage} />}
    </div>
  )
}

export default ProjectsList
