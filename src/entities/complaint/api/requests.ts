import { mapComplaintDto } from '../lib/mappers'
import type { Complaint, ComplaintSearchResponse, ComplaintStatus } from '../model/types'
import { api, ENDPOINTS } from '@/shared'

export const getComplaints = async (offset: number, limit: number): Promise<{ complaints: Complaint[]; total: number }> => {
  const { data } = await api.get<ComplaintSearchResponse>(ENDPOINTS.COMPLAINTS, { params: { offset, limit } })
  return {
    complaints: (data.items ?? []).map(mapComplaintDto),
    total: data.total
  }
}

export const resolveComplaint = async (id: string, status: Exclude<ComplaintStatus, 'Pending'>): Promise<void> => {
  await api.put(ENDPOINTS.COMPLAINT_BY_ID(id), { status })
}
