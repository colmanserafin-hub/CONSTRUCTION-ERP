import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  checkSession: () => api.get('/auth/session'),
};

export const projectAPI = {
  getAll: () => api.get('/projects'),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
};

export const taskAPI = {
  getAll: () => api.get('/tasks'),
  create: (data) => api.post('/tasks', data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  uploadProof: (taskId, formData) => {
    return api.post(`/tasks/${taskId}/upload-proof`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export const materialAPI = {
  getAll: () => api.get('/materials'),
  getRequests: () => api.get('/material-requests'),
  createRequest: (data) => api.post('/material-requests', data),
  approveRequest: (id, status, reason) => 
    api.put(`/material-requests/${id}/approve`, { status, rejection_reason: reason }),
};

export const notificationAPI = {
  getAll: () => api.get('/notifications'),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/mark-all-read'),
};

export const attendanceAPI = {
  getAll: () => api.get('/attendance'),
  fileAttendance: (data) => api.post('/attendance', data),
};

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getForemen: () => api.get('/foremen'),
};

export const paymentAPI = {
  getAll: () => api.get('/payments'),
  createRequest: (data) => api.post('/payments', data),
  approve: (id, status, reason) => 
    api.put(`/payments/${id}/approve`, { status, rejection_reason: reason }),
};

export default api;