import styles from './SkillsSettingsPage.module.css'
import { SkillList } from '@/widgets/skill-list'
import { CreateSkillForm } from '@/features/manage-skills'

export function SkillsSettingsPage() {
  return (
    <div className={styles.container}>
      <SkillList />
      <CreateSkillForm />
    </div>
  )
}
