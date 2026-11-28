import { useState } from 'react'
import styles from './SkillForms.module.css'
import { useEditSkill } from '../api/mutations'
import { useProjectRoleTypes } from '@/entities/project-role-type'
import type { Skill } from '@/entities/skill'
import { AgreeButton, Card, EditIcon, Input, Modal } from '@/shared'

interface EditSkillButtonProps {
  skill: Skill
}

export function EditSkillButton({ skill }: EditSkillButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState(skill.name)
  const [roleTypeId, setRoleTypeId] = useState(skill.roleTypeId)

  const { data: roleTypes = [] } = useProjectRoleTypes()
  const { mutate: editSkill, isPending } = useEditSkill()

  const handleOpen = () => {
    setName(skill.name)
    setRoleTypeId(skill.roleTypeId)
    setIsOpen(true)
  }

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault()
    if (!name.trim() || !roleTypeId) return
    editSkill({ id: skill.id, name: name.trim(), roleTypeId }, { onSettled: () => setIsOpen(false) })
  }

  const isIdentical = name.trim() === skill.name && roleTypeId === skill.roleTypeId

  return (
    <>
      <EditIcon className={styles.iconButton} onClick={handleOpen} />
      <Modal isOpened={isOpen} onClose={() => setIsOpen(false)}>
        <Card title='Изменение навыка' className={styles.modalCard}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <Input placeholder='Название навыка' value={name} onChange={e => setName(e.target.value)} onClear={() => setName('')} />
            <select
              className={styles.select}
              value={roleTypeId}
              onChange={e => setRoleTypeId(e.target.value)}
              aria-label='Тип проектной роли'
            >
              {roleTypes.map(rt => (
                <option key={rt.id} value={rt.id}>
                  {rt.name}
                </option>
              ))}
            </select>
            <AgreeButton disabled={!name.trim() || !roleTypeId || isIdentical} isLoading={isPending}>
              Подтвердить
            </AgreeButton>
          </form>
        </Card>
      </Modal>
    </>
  )
}
