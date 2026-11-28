/* eslint-disable fsd/no-cross-slice-dependency */
/* eslint-disable fsd/forbidden-imports */
import type { Tag } from '@/entities/tag'
import type { ProjectRoleType } from '@/entities/project-role-type'
import type { CheckpointGroup } from '@/entities/checkpoint'

export type ProjectStatus =
  | 'Pending'
  | 'NeedsRework'
  | 'Recruiting'
  | 'RecruitmentCompleted'
  | 'InProgress'
  | 'Completed'
  | 'Rejected'
  | 'NotImplemented'

export type ProjectType = 'Case' | 'Real' | 'Study'
export type ProjectSort = 'relevance' | 'created_asc' | 'created_desc'

export type ProjectPartner = {
  id: string
  name: string
  profilePicture?: string
}

export type ProjectPlatformLink = {
  platformId: string
  name: string
  url: string
}

export type ProjectCheckpoint = {
  title: string
  deadline: Date
}

export type StudyProjectPrdDto = {
  prerequisites: string
  projectGoal: string
  keyFunctionality?: string[]
}

export type CaseProjectPrdDto = {
  prerequisites: string
  audience?: {
    title: string
    minAge: number
    maxAge: number
    description: string
  }[]
  projectGoal: string
  functional?: string[]
  problemStatement: string
}

export type RealProjectPrdDto = {
  businessGoal: string
  productVision: string
  projectGoal: string
  audience?: {
    title: string
    minAge: number
    maxAge: number
    description: string
  }[]
  businessMetrics?: string[]
  functional?: string[]
  nonFunctional?: string[]
  projectPlan?: string[]
}

export type Project = {
  type: ProjectType
  id: string
  ownerId: string
  partner: ProjectPartner
  status: ProjectStatus
  meta: {
    title: string
    description: string
  }
  checkpointGroup: CheckpointGroup
  customCheckpoints?: ProjectCheckpoint[]
  roles?: {
    roleId: string
    roleType: ProjectRoleType
    placesCount: number
    minPlacesCount: number
    studentIds: string[]
    applicationsCount?: number
    skills: {
      skillId: string
      skillName: string
      roleTypeId?: string
    }[]
  }[]
  primaryTag: Tag
  tags?: Tag[]
  prdMeta: StudyProjectPrdDto | CaseProjectPrdDto | RealProjectPrdDto
  repository?: ProjectPlatformLink[]
  taskTracker?: ProjectPlatformLink[]
  otherPlatforms?: ProjectPlatformLink[]
  isPromoted: boolean
  isLikedByMe?: boolean
}

export type ProjectDto = {
  type?: ProjectType
  id: string
  ownerId: number
  partner?: {
    projectPartnerId: string
    name: string
    profilePicture?: string
  }
  partnerId?: string
  status: string
  meta: {
    title: string
    description: string
  }
  checkpoints?: {
    id: string
    name: string
    checkpoints: {
      title: string
      deadline: string
    }[]
  }
  customCheckpoints?: {
    title: string
    deadline: string
  }[]
  roles?: {
    roleId: string
    roleType: {
      id: string
      name: string
    }
    placesCount: number
    minPlacesCount: number
    places?: number[]
    applicationsCount?: number
    skills?: {
      skillId: string
      skillName: string
      roleTypeId?: string
    }[]
  }[]
  primaryTag: {
    tagId: string
    tagName: string
    groupId: string
  }
  tags?: {
    tagId: string
    tagName: string
    groupId: string
  }[]
  prdMeta: StudyProjectPrdDto | CaseProjectPrdDto | RealProjectPrdDto
  repository?: ProjectPlatformLink[]
  taskTracker?: ProjectPlatformLink[]
  otherPlatforms?: ProjectPlatformLink[]
  isPromoted: boolean
  isLikedByMe?: boolean
}

export type ProjectFilters = {
  query?: string
  offset: number
  limit: number
  status?: ProjectStatus[]
  projectType?: ProjectType[]
  sort?: ProjectSort
}

export type ModeratorComment = {
  comment?: string
}
