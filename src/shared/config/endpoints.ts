const LOGIN_BASE = import.meta.env.VITE_REF_POST_LOGIN || import.meta.env.VITE_API_LOGIN_URL || '/auth/login'
const STATUS_BASE = import.meta.env.VITE_REF_GET_AUTH_STATUS || import.meta.env.VITE_API_AUTH_STATUS_URL || '/auth/status'
const ME_BASE = import.meta.env.VITE_REF_GET_ME_DATA || import.meta.env.VITE_API_ME_URL || '/users/me'
const REFRESH_BASE = import.meta.env.VITE_REF_POST_RELOGIN || import.meta.env.VITE_API_RELOGIN_URL || '/auth/refresh'
const LOGOUT_BASE = import.meta.env.VITE_REF_POST_LOGOUT || import.meta.env.VITE_API_LOGOUT_URL || '/auth/logout'

const USERS_BASE = import.meta.env.VITE_REF_GET_USERS || import.meta.env.VITE_API_USERS_URL || '/users'
const ROLES_SUFFIX = import.meta.env.VITE_REF_ROLES || '/roles'
const PROJECTS_BASE = import.meta.env.VITE_REF_GET_PROJECTS || import.meta.env.VITE_API_PROJECTS_URL || '/projects'

const TAGS_BASE = import.meta.env.VITE_API_TAGS_URL || '/tags'
const TAG_GROUPS_BASE = import.meta.env.VITE_API_TAG_GROUPS_URL || '/tag-groups'
const PROJECT_ROLES_BASE = import.meta.env.VITE_API_PROJECT_ROLES_URL || import.meta.env.VITE_API_COMPETENCIES_URL || '/role-types'
const PARTNERS_BASE = import.meta.env.VITE_API_PARTNERS_URL || '/partners'
const CHECKPOINTS_BASE = import.meta.env.VITE_API_CHECKPOINTS_URL || '/projects/checkpoints'
const SKILLS_BASE = import.meta.env.VITE_API_SKILLS_URL || '/skills'
const PLATFORMS_BASE = import.meta.env.VITE_PLATFORMS_URL || '/platforms'
const COMPLAINTS_BASE = '/moderation/complaints'
const SPRINTS_BASE = '/sprints'

export const ENDPOINTS = {
  LOGIN: LOGIN_BASE,
  STATUS: STATUS_BASE,
  ME: ME_BASE,
  REFRESH: REFRESH_BASE,
  LOGOUT: LOGOUT_BASE,
  USER_BY_ID: (userId: string) => `${USERS_BASE}/${userId}`,
  USERS_BY_NAME: USERS_BASE,
  USER_SCORES: (userId: string) => `${USERS_BASE}/${userId}/scores`,
  USER_ROLES: (userId: string, roleName: string) => `${USERS_BASE}/${userId}${ROLES_SUFFIX}/${roleName}`,
  PROJECTS: PROJECTS_BASE,
  PROJECT_BY_ID: (projectId: string) => `${PROJECTS_BASE}/${projectId}`,
  PROJECT_STATUS: (projectId: string, status: string) => `${PROJECTS_BASE}/${projectId}/status/${status}`,
  PROJECT_REVIEW: (projectId: string) => `${PROJECTS_BASE}/${projectId}/review`,
  PROJECT_PROMOTED: (projectId: string) => `${PROJECTS_BASE}/${projectId}/promoted`,
  PROJECT_TEAM: (projectId: string) => `${PROJECTS_BASE}/${projectId}/team`,
  PROJECT_TEAM_MEMBER: (projectId: string, userId: string) => `${PROJECTS_BASE}/${projectId}/team/${userId}`,
  PROJECT_UNBLOCK: (projectId: string) => `/admin/projects/${projectId}/unblock`,
  TAGS: TAGS_BASE,
  TAG_BY_ID: (tagId: string) => `${TAGS_BASE}/${tagId}`,
  TAG_GROUPS: TAG_GROUPS_BASE,
  TAG_GROUP_BY_ID: (groupId: string) => `${TAG_GROUPS_BASE}/${groupId}`,
  PROJECT_ROLES: PROJECT_ROLES_BASE,
  PROJECT_ROLE_BY_ID: (roleId: string) => `${PROJECT_ROLES_BASE}/${roleId}`,
  PARTNERS: PARTNERS_BASE,
  PARTNER_BY_ID: (partnerId: string) => `${PARTNERS_BASE}/${partnerId}`,
  CHECKPOINTS: CHECKPOINTS_BASE,
  CHECKPOINT_BY_ID: (checkpointId: string) => `${CHECKPOINTS_BASE}/${checkpointId}`,
  SKILLS: SKILLS_BASE,
  SKILL_BY_ID: (skillId: string) => `${SKILLS_BASE}/${skillId}`,
  PLATFORMS: PLATFORMS_BASE,
  PLATFORM_BY_ID: (platformId: string) => `${PLATFORMS_BASE}/${platformId}`,
  COMPLAINTS: COMPLAINTS_BASE,
  COMPLAINT_BY_ID: (id: string) => `${COMPLAINTS_BASE}/${id}`,
  SPRINTS: SPRINTS_BASE,
  SPRINTS_CURRENT: `${SPRINTS_BASE}/current`
}
