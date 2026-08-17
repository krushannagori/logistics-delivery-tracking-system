import api from './api'

export const getAllShipments = () => api.get('/api/shipments').then(r => r.data)
export const createShipment = (payload) => api.post('/api/shipments', payload).then(r => r.data)
export const trackShipment = (trackingNumber) =>
  api.get(`/api/shipments/track/${trackingNumber}`).then(r => r.data)
export const updateShipmentStatus = (id, payload) =>
  api.patch(`/api/shipments/${id}/status`, payload).then(r => r.data)
export const assignAgent = (id, agentId) =>
  api.patch(`/api/shipments/${id}/assign-agent/${agentId}`).then(r => r.data)
