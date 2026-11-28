import { useState } from 'react'
import styles from './PlatformForms.module.css'
import { useCreatePlatform } from '../api/mutations'
import { PLATFORM_CATEGORIES, getPlatformCategoryLabel, type PlatformCategory } from '@/entities/platform'
import { AgreeButton, Card, Input } from '@/shared'

export function CreatePlatformForm() {
  const { mutate: createPlatform, isPending } = useCreatePlatform()
  const [name, setName] = useState('')
  const [category, setCategory] = useState<PlatformCategory>('Repository')

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault()
    if (!name.trim()) return
    createPlatform(
      { name: name.trim(), category },
      {
        onSuccess: () => setName('')
      }
    )
  }

  return (
    <Card title='Добавление платформы'>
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
        <AgreeButton disabled={!name.trim()} isLoading={isPending}>
          Создать
        </AgreeButton>
      </form>
    </Card>
  )
}
