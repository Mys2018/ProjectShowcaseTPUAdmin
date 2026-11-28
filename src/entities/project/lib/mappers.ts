import type { Project, ProjectDto, ProjectStatus, ProjectType } from '../model/types'

const STATUS_MAP: Record<string, ProjectStatus> = {
  pending: 'Pending',
  needsrework: 'NeedsRework',
  needs_rework: 'NeedsRework',
  recruiting: 'Recruiting',
  recruitmentcompleted: 'RecruitmentCompleted',
  recruitment_completed: 'RecruitmentCompleted',
  inprogress: 'InProgress',
  in_progress: 'InProgress',
  completed: 'Completed',
  rejected: 'Rejected',
  notimplemented: 'NotImplemented',
  not_implemented: 'NotImplemented'
}

const normalizeStatus = (raw: string): ProjectStatus => {
  return STATUS_MAP[raw.toLowerCase()] ?? 'Pending'
}

const inferProjectType = (dto: ProjectDto): ProjectType => {
  if (dto.type) return dto.type
  if ('businessGoal' in dto.prdMeta) return 'Real'
  if ('problemStatement' in dto.prdMeta) return 'Case'
  return 'Study'
}

const parseDeadline = (deadlineStr: string): Date => {
  const [year, month, day] = deadlineStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export const mapProjectDto = (dto: ProjectDto): Project => ({
  type: inferProjectType(dto),
  id: dto.id,
  ownerId: dto.ownerId.toString(),
  partner: {
    id: dto.partner?.projectPartnerId ?? dto.partnerId ?? '',
    name: dto.partner?.name ?? (dto.partnerId ? `Партнёр ${dto.partnerId}` : 'Без партнёра'),
    profilePicture: dto.partner?.profilePicture
  },
  status: normalizeStatus(dto.status),
  meta: dto.meta,
  checkpointGroup: {
    id: dto.checkpoints?.id ?? '',
    title: dto.checkpoints?.name ?? 'Без набора чекпоинтов',
    checkpoints: (dto.checkpoints?.checkpoints ?? []).map(c => ({
      title: c.title,
      deadline: parseDeadline(c.deadline)
    }))
  },
  customCheckpoints: dto.customCheckpoints?.map(c => ({
    title: c.title,
    deadline: parseDeadline(c.deadline)
  })),
  roles: dto.roles?.map(r => ({
    roleId: r.roleId,
    roleType: r.roleType,
    placesCount: r.placesCount,
    minPlacesCount: r.minPlacesCount,
    applicationsCount: r.applicationsCount,
    studentIds: (r.places ?? []).map(String),
    skills: r.skills ?? []
  })),
  primaryTag: {
    id: dto.primaryTag.tagId,
    name: dto.primaryTag.tagName,
    groupId: dto.primaryTag.groupId
  },
  tags: dto.tags?.map(t => ({
    id: t.tagId,
    name: t.tagName,
    groupId: t.groupId
  })),
  prdMeta: dto.prdMeta,
  repository: dto.repository,
  taskTracker: dto.taskTracker,
  otherPlatforms: dto.otherPlatforms,
  isPromoted: dto.isPromoted,
  isLikedByMe: dto.isLikedByMe
})
