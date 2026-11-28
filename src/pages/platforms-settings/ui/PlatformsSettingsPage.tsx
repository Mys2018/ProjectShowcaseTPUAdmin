import styles from './PlatformsSettingsPage.module.css'
import { PlatformList } from '@/widgets/platform-list'
import { CreatePlatformForm } from '@/features/manage-platforms'

export function PlatformsSettingsPage() {
  return (
    <div className={styles.container}>
      <PlatformList />
      <CreatePlatformForm />
    </div>
  )
}
