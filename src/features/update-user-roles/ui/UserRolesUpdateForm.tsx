import { useState } from 'react'
import styles from './UserRolesUpdateForm.module.css'
import { useRemoveUserRole, useSetUserRole } from '../api/mutations'
import { ROLES_TRANSLATIONS, useUserById, type UserRole } from '@/entities/user'
import { AgreeButton, Card, ConfirmModal, Input, Modal } from '@/shared'

interface UserRolesUpdateFormProps {
  userId: string
}

export function UserRolesUpdateForm({ userId }: UserRolesUpdateFormProps) {
  const { data: user, isError } = useUserById(userId)
  const { mutate: setRoleMutate, isPending: isSetPending } = useSetUserRole()
  const { mutate: removeRoleMutate, isPending: isRemovePending } = useRemoveUserRole()

  const [changingRole, setChangingRole] = useState<{ role: UserRole['type']; isActive: boolean } | null>(null)
  const [studentModalOpen, setStudentModalOpen] = useState(false)
  const [course, setCourse] = useState('')
  const [school, setSchool] = useState('')
  const [group, setGroup] = useState('')

  if (isError || !user) return <h2>Произошла ошибка :P</h2>

  const handleRoleClick = (roleType: UserRole['type'], isActive: boolean) => {
    if (!isActive && roleType === 'Student') {
      setCourse('')
      setSchool('')
      setGroup('')
      setStudentModalOpen(true)
      return
    }
    setChangingRole({ role: roleType, isActive })
  }

  const handleRoleChange = (roleName: UserRole['type'], isActive: boolean) => {
    if (!isActive) {
      if (roleName === 'Student') return
      setRoleMutate({ userId, type: roleName, payload: {} }, { onSettled: () => setChangingRole(null) })
    } else {
      removeRoleMutate({ userId, type: roleName }, { onSettled: () => setChangingRole(null) })
    }
  }

  const handleStudentSubmit = (e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault()
    if (!course.trim() || !school.trim() || !group.trim()) return
    setRoleMutate(
      { userId, type: 'Student', payload: { course: course.trim(), school: school.trim(), meta: { group: group.trim() } } },
      { onSettled: () => setStudentModalOpen(false) }
    )
  }

  const roleItems = Object.keys(ROLES_TRANSLATIONS).map(role => {
    const roleType = role as UserRole['type']
    const isActive = user.roles.some(r => r.type === roleType)
    return (
      <li
        key={role}
        className={`${styles.item} ${isActive ? styles.active : ''}`}
        onClick={() => handleRoleClick(roleType, isActive)}
      >
        {ROLES_TRANSLATIONS[roleType]}
      </li>
    )
  })

  return (
    <aside className={styles.container}>
      <p className={styles.title}>Роли пользователя</p>
      <ul className={styles.list}>{roleItems}</ul>
      <ConfirmModal
        isOpened={changingRole !== null}
        isPending={isSetPending || isRemovePending}
        text={
          changingRole
            ? changingRole.isActive
              ? `Снять роль «${ROLES_TRANSLATIONS[changingRole.role]}»?`
              : `Выдать роль «${ROLES_TRANSLATIONS[changingRole.role]}»?`
            : undefined
        }
        onSubmit={() => changingRole && handleRoleChange(changingRole.role, changingRole.isActive)}
        onReject={() => setChangingRole(null)}
      />
      <Modal isOpened={studentModalOpen} onClose={() => setStudentModalOpen(false)}>
        <Card title='Выдача роли «Студент»' className={styles.studentCard}>
          <form className={styles.studentForm} onSubmit={handleStudentSubmit}>
            <Input placeholder='Курс (например, 3)' value={course} onChange={e => setCourse(e.target.value)} onClear={() => setCourse('')} />
            <Input placeholder='Инженерная школа (например, ИШИТР)' value={school} onChange={e => setSchool(e.target.value)} onClear={() => setSchool('')} />
            <Input placeholder='Группа (например, 8К21)' value={group} onChange={e => setGroup(e.target.value)} onClear={() => setGroup('')} />
            <AgreeButton disabled={!course.trim() || !school.trim() || !group.trim()} isLoading={isSetPending}>
              Выдать роль
            </AgreeButton>
          </form>
        </Card>
      </Modal>
    </aside>
  )
}
