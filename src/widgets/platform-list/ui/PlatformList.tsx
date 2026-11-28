import { Fragment } from 'react/jsx-runtime'
import styles from './PlatformList.module.css'
import { EditPlatformButton, RemovePlatformButton } from '@/features/manage-platforms'
import { getPlatformCategoryLabel, usePlatforms } from '@/entities/platform'
import { TextSkeleton } from '@/shared'

export function PlatformList() {
  const { data: groups = [], isLoading, isError, isSuccess } = usePlatforms()

  return (
    <div className={styles.container}>
      <div className={styles.list}>
        {isLoading && Array.from({ length: 4 }, (_, i) => <TextSkeleton key={i} className={styles.skeleton} />)}
        {isError && <h3 className={styles.placeholder}>Произошла ошибка :P</h3>}
        {isSuccess && groups.length === 0 ? (
          <h3 className={styles.placeholder}>Ничего не нашлось!</h3>
        ) : (
          groups.map(group => (
            <Fragment key={group.category}>
              <div className={styles.groupHeader}>
                <h5>{getPlatformCategoryLabel(group.category)}</h5>
                <span className={styles.count}>{group.platforms.length}</span>
              </div>
              {group.platforms.map(platform => (
                <div key={platform.id} className={styles.row}>
                  <p>{platform.name}</p>
                  <div className={styles.actions}>
                    <EditPlatformButton platform={platform} />
                    <RemovePlatformButton platformId={platform.id} />
                  </div>
                </div>
              ))}
            </Fragment>
          ))
        )}
      </div>
    </div>
  )
}
