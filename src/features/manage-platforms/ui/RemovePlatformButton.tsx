import { useState } from 'react'
import { useRemovePlatform } from '../api/mutations'
import { CloseButton, ConfirmModal } from '@/shared'

interface RemovePlatformButtonProps {
  platformId: string
}

export function RemovePlatformButton({ platformId }: RemovePlatformButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { mutate: removePlatform, isPending } = useRemovePlatform()

  return (
    <>
      <CloseButton onClick={() => setIsOpen(true)} />
      <ConfirmModal
        isOpened={isOpen}
        isPending={isPending}
        text='Удалить выбранную платформу?'
        onSubmit={() => removePlatform(platformId, { onSettled: () => setIsOpen(false) })}
        onReject={() => setIsOpen(false)}
      />
    </>
  )
}
