import { useState } from 'react'
import styles from './SkillList.module.css'
import { EditSkillButton, RemoveSkillButton } from '@/features/manage-skills'
import { useProjectRoleTypes } from '@/entities/project-role-type'
import { useSkills } from '@/entities/skill'
import { SearchInput, TextSkeleton, useDebounce } from '@/shared'

export function SkillList() {
  const [search, setSearch] = useState('')
  const [roleTypeFilter, setRoleTypeFilter] = useState('')
  const debouncedSearch = useDebounce(search, 300)

  const { data: roleTypes = [] } = useProjectRoleTypes()
  const { data: skills = [], isLoading, isError, isSuccess } = useSkills({
    query: debouncedSearch.trim(),
    roleType: roleTypeFilter || undefined,
    limit: 100
  })

  const roleMap = new Map(roleTypes.map(r => [r.id, r.name]))

  return (
    <div className={styles.container}>
      <div className={styles.filters}>
        <SearchInput
          value={search}
          onChange={e => setSearch(e.target.value)}
          onClear={() => setSearch('')}
          placeholder='Найти навык...'
        />
        <select
          className={styles.select}
          value={roleTypeFilter}
          onChange={e => setRoleTypeFilter(e.target.value)}
          aria-label='Фильтр по проектной роли'
        >
          <option value=''>Все проектные роли</option>
          {roleTypes.map(rt => (
            <option key={rt.id} value={rt.id}>
              {rt.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.list}>
        {isLoading && Array.from({ length: 5 }, (_, i) => <TextSkeleton key={i} className={styles.skeleton} />)}
        {isError && <h3 className={styles.placeholder}>Произошла ошибка :P</h3>}
        {isSuccess && skills.length === 0 ? (
          <h3 className={styles.placeholder}>Ничего не нашлось!</h3>
        ) : (
          skills.map(skill => (
            <div key={skill.id} className={styles.row}>
              <div className={styles.info}>
                <p className={styles.name}>{skill.name}</p>
                <span className={styles.roleTag}>{roleMap.get(skill.roleTypeId) ?? skill.roleTypeId}</span>
              </div>
              <div className={styles.actions}>
                <EditSkillButton skill={skill} />
                <RemoveSkillButton skillId={skill.id} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
