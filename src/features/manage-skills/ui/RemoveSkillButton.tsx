import { useState } from 'react'
import { useRemoveSkill } from '../api/mutations'
import { CloseButton, ConfirmModal } from '@/shared'

interface RemoveSkillButtonProps {
  skillId: string
}

export function RemoveSkillButton({ skillId }: RemoveSkillButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { mutate: removeSkill, isPending } = useRemoveSkill()

  return (
    <>
      <CloseButton onClick={() => setIsOpen(true)} />
      <ConfirmModal
        isOpened={isOpen}
        isPending={isPending}
        text='Удалить выбранный навык?'
        onSubmit={() => removeSkill(skillId, { onSettled: () => setIsOpen(false) })}
        onReject={() => setIsOpen(false)}
      />
    </>
  )
}
