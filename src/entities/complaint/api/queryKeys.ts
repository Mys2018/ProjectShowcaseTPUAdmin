export const queryKeys = {
  all: ['complaints'] as const,
  list: (params: { offset: number; limit: number }) => [...queryKeys.all, 'list', params] as const
}
