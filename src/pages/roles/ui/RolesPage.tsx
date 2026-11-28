import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './RolesPage.module.css'
import { ROLES_TRANSLATIONS, UserSlot, useUsersByName, type UserRole } from '@/entities/user'
import { Card, SearchInput, useDebounce } from '@/shared'

const ROLE_DESCRIPTIONS: Record<UserRole['type'], string> = {
  Admin: 'Полный доступ ко всем разделам админки, справочникам, модерации проектов и управлению ролями.',
  Moderator: 'Модерация проектов, смена статусов, рассмотрение жалоб пользователей.',
  Roop: 'Руководитель образовательной программы: просмотр проектов и участие в согласовании.',
  Curator: 'Наставник/куратор проектов, ведение и сопровождение проектных команд.',
  Teacher: 'Преподаватель: руководство учебными и кейсовыми проектами, оценка спринтов.',
  Mentor: 'Ментор команды: консультирование участников по профессиональным задачам.',
  Student: 'Участник проектных команд (курс, инженерная школа, учебная группа).',
  Default: 'Базовый авторизованный пользователь витрины проектов.'
}

export const RolesPage = () => {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)
  const { data, isLoading } = useUsersByName(debouncedSearch.trim(), 0, 8, debouncedSearch.trim().length > 0)

  const roles = Object.keys(ROLES_TRANSLATIONS) as UserRole['type'][]

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h2>Роли и права</h2>
        <p className={styles.subtitle}>Матрица ролей системы и быстрый переход к выдаче ролей пользователю</p>
      </div>

      <section className={styles.rolesGrid}>
        {roles.map(role => (
          <Card key={role} className={styles.roleCard}>
            <div className={styles.roleTop}>
              <h5>{ROLES_TRANSLATIONS[role]}</h5>
              <span className={styles.roleCode}>{role}</span>
            </div>
            <p className={styles.roleDesc}>{ROLE_DESCRIPTIONS[role]}</p>
          </Card>
        ))}
      </section>

      <Card title='Назначить или изменить роль пользователю' className={styles.searchCard}>
        <SearchInput
          value={search}
          onChange={e => setSearch(e.target.value)}
          onClear={() => setSearch('')}
          placeholder='Введите имя или фамилию пользователя...'
        />

        {debouncedSearch.trim() && (
          <div className={styles.results}>
            {isLoading && <p className={styles.muted}>Поиск...</p>}
            {!isLoading && (data?.users.length ?? 0) === 0 && <p className={styles.muted}>Пользователи не найдены</p>}
            {data?.users.map(user => (
              <Link key={user.id} to={`/user/${user.id}`} className={styles.userLink}>
                <UserSlot user={user} className={styles.userSlot} onClick={() => {}} />
              </Link>
            ))}
          </div>
        )}
      </Card>
    </main>
  )
}
