import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;

export const shiftTemplateApi = {
  list: () => api.get('/shift-templates'),
  get: (id: number) => api.get(`/shift-templates/${id}`),
  create: (data: any) => api.post('/shift-templates', data),
  update: (id: number, data: any) => api.put(`/shift-templates/${id}`, data),
  transition: (id: number, status: string) => api.post(`/shift-templates/${id}/transition`, { status }),
  delete: (id: number) => api.delete(`/shift-templates/${id}`),
};

export const nurseApi = {
  list: () => api.get('/nurses'),
  get: (id: number) => api.get(`/nurses/${id}`),
  create: (data: any) => api.post('/nurses', data),
  update: (id: number, data: any) => api.put(`/nurses/${id}`, data),
  batchImport: (data: any[]) => api.post('/nurses/batch-import', data),
  review: (id: number, status: string) => api.post(`/nurses/${id}/review`, { status }),
  delete: (id: number) => api.delete(`/nurses/${id}`),
};

export const handoverItemApi = {
  list: (params?: any) => api.get('/handover-items', { params }),
  get: (id: number) => api.get(`/handover-items/${id}`),
  create: (data: any) => api.post('/handover-items', data),
  update: (id: number, data: any) => api.put(`/handover-items/${id}`, data),
  confirm: (id: number) => api.post(`/handover-items/${id}/confirm`),
  delete: (id: number) => api.delete(`/handover-items/${id}`),
};

export const bedsideTaskApi = {
  list: (params?: any) => api.get('/bedside-tasks', { params }),
  get: (id: number) => api.get(`/bedside-tasks/${id}`),
  create: (data: any) => api.post('/bedside-tasks', data),
  update: (id: number, data: any) => api.put(`/bedside-tasks/${id}`, data),
  aggregateExceptions: () => api.get('/bedside-tasks/aggregate/exceptions'),
  delete: (id: number) => api.delete(`/bedside-tasks/${id}`),
};

export const gapRequestApi = {
  list: () => api.get('/gap-requests'),
  history: () => api.get('/gap-requests/history'),
  get: (id: number) => api.get(`/gap-requests/${id}`),
  create: (data: any) => api.post('/gap-requests', data),
  update: (id: number, data: any) => api.put(`/gap-requests/${id}`, data),
  delete: (id: number) => api.delete(`/gap-requests/${id}`),
};

export const overtimeRecordApi = {
  list: () => api.get('/overtime-records'),
  get: (id: number) => api.get(`/overtime-records/${id}`),
  create: (data: any) => api.post('/overtime-records', data),
  update: (id: number, data: any) => api.put(`/overtime-records/${id}`, data),
  processConclusion: (id: number, status: string, riskLevel?: string) =>
    api.post(`/overtime-records/${id}/conclusion`, { status, riskLevel }),
  delete: (id: number) => api.delete(`/overtime-records/${id}`),
};

export const riskAlertApi = {
  list: () => api.get('/risk-alerts'),
  get: (id: number) => api.get(`/risk-alerts/${id}`),
  create: (data: any) => api.post('/risk-alerts', data),
  update: (id: number, data: any) => api.put(`/risk-alerts/${id}`, data),
  resolve: (id: number) => api.post(`/risk-alerts/${id}/resolve`),
  delete: (id: number) => api.delete(`/risk-alerts/${id}`),
};

export const calculationApi = {
  shiftCoverage: () => api.get('/calculate/shift-coverage'),
  handoverPunctuality: () => api.get('/calculate/handover-punctuality'),
  overtimeBalance: () => api.get('/calculate/overtime-balance'),
};

export const statisticsApi = {
  dashboard: () => api.get('/statistics/dashboard'),
  trends: () => api.get('/statistics/trends'),
};

export const exportApi = {
  json: () => api.get('/export/json'),
  csv: (entity: string) => api.get(`/export/csv/${entity}`, { responseType: 'blob' }),
};

export const seedApi = {
  reset: () => api.post('/seed/reset'),
};

export const auditLogApi = {
  list: () => api.get('/audit-logs'),
  getByEntity: (entityType: string, entityId: number) =>
    api.get(`/audit-logs/${entityType}/${entityId}`),
};
