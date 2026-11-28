import { useState } from 'react'
import styles from './SkillForms.module.css'
import { useCreateSkill } from '../api/mutations'
import { useProjectRoleTypes } from '@/entities/project-role-type'
import { AgreeButton, Card, Input } from '@/shared'

export function CreateSkillForm() {
  const { mutate: createSkill, isPending } = useCreateSkill()
  const { data: roleTypes = [] } = useProjectRoleTypes()
  const [name, setName] = useState('')
  const [roleTypeId, setRoleTypeId] = useState('')

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault()
    if (!name.trim() || !roleTypeId) return
    createSkill(
      { name: name.trim(), roleTypeId },
      {
        onSuccess: () => {
          setName('')
          setRoleTypeId('')
        }
      }
    )
  }

  return (
    <Card title='Добавление навыка'>
      <form className={styles.form} onSubmit={handleSubmit}>
        <Input placeholder='Название навыка' value={name} onChange={e => setName(e.target.value)} onClear={() => setName('')} />
        <select
          className={styles.select}
          value={roleTypeId}
          onChange={e => setRoleTypeId(e.target.value)}
          aria-label='Тип проектной роли'
        >
          <option value=''>Выберите проектную роль</option>
          {roleTypes.map(rt => (
            <option key={rt.id} value={rt.id}>
              {rt.name}
            </option>
          ))}
        </select>
        <AgreeButton disabled={!name.trim() || !roleTypeId} isLoading={isPending}>
          Создать
        </AgreeButton>
      </form>
    </Card>
  )
}
