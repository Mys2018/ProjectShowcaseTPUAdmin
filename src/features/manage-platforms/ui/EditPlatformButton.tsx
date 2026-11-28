import { useState } from 'react'
import styles from './PlatformForms.module.css'
import { useEditPlatform } from '../api/mutations'
import { PLATFORM_CATEGORIES, getPlatformCategoryLabel, type Platform, type PlatformCategory } from '@/entities/platform'
import { AgreeButton, Card, EditIcon, Input, Modal } from '@/shared'

interface EditPlatformButtonProps {
  platform: Platform
}

export function EditPlatformButton({ platform }: EditPlatformButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState(platform.name)
  const [category, setCategory] = useState<PlatformCategory>(platform.category)

  const { mutate: editPlatform, isPending } = useEditPlatform()

  const handleOpen = () => {
    setName(platform.name)
    setCategory(platform.category)
    setIsOpen(true)
  }

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault()
    if (!name.trim()) return
    editPlatform({ id: platform.id, name: name.trim(), category }, { onSettled: () => setIsOpen(false) })
  }

  const isIdentical = name.trim() === platform.name && category === platform.category

  return (
    <>
      <EditIcon className={styles.iconButton} onClick={handleOpen} />
      <Modal isOpened={isOpen} onClose={() => setIsOpen(false)}>
        <Card title='Изменение платформы' className={styles.modalCard}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <Input placeholder='Название платформы' value={name} onChange={e => setName(e.target.value)} onClear={() => setName('')} />
            <select
              className={styles.select}
              value={category}
              onChange={e => setCategory(e.target.value as PlatformCategory)}
              aria-label='Категория платформы'
            >
              {PLATFORM_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>
                  {getPlatformCategoryLabel(cat)}
                </option>
              ))}
            </select>
            <AgreeButton disabled={!name.trim() || isIdentical} isLoading={isPending}>
              Подтвердить
            </AgreeButton>
          </form>
        </Card>
      </Modal>
    </>
  )
}
