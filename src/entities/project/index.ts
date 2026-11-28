export { ProjectSlot } from './ui/project-slot/ProjectSlot.tsx'
export type {
  Project,
  ProjectStatus,
  ProjectType,
  ProjectSort,
  ProjectFilters,
  StudyProjectPrdDto,
  CaseProjectPrdDto,
  RealProjectPrdDto
} from './model/types.ts'
export {
  useProjects as useProjectsByName,
  useUserProjects,
  useProjectById,
  useProjectReview
} from './api/queries.ts'
export {
  updateProjectStatus,
  toggleProjectPromoted,
  deleteProject,
  unblockProject
} from './api/requests.ts'
export { queryKeys as projectKeys } from './api/queryKeys.ts'
export { getStatusTranslation, PROJECT_STATUSES } from './lib/getStatusTranslation.ts'
export { getTypeTranslation } from './lib/getTypeTranslation.ts'
