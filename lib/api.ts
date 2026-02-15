import axios from 'axios'

const API_URL = process.env.API_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Intercepteur pour ajouter le token JWT
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

export interface LoginData {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name?: string
}

export interface Client {
  id: string
  name: string
  email: string
  phone?: string
  address?: string
  city?: string
  status: string
}

export interface Project {
  id: string
  name: string
  description?: string
  template: string
  status: string
  vercelUrl?: string
  clientId: string
}

export const authApi = {
  login: (data: LoginData) => api.post('/api/auth/login', data),
  register: (data: RegisterData) => api.post('/api/auth/register', data),
  logout: () => api.post('/api/auth/logout'),
}

export const clientsApi = {
  getAll: () => api.get<Client[]>('/api/clients'),
  getById: (id: string) => api.get<Client>(`/api/clients/${id}`),
  create: (data: Omit<Client, 'id'>) => api.post<Client>('/api/clients', data),
  update: (id: string, data: Partial<Client>) => api.put(`/api/clients/${id}`, data),
  delete: (id: string) => api.delete(`/api/clients/${id}`),
}

export const projectsApi = {
  getAll: () => api.get<Project[]>('/api/projects'),
  getById: (id: string) => api.get<Project>(`/api/projects/${id}`),
  create: (data: Omit<Project, 'id'>) => api.post<Project>('/api/projects', data),
  deploy: (projectId: string) => api.post(`/api/projects/${projectId}/deploy`),
}

export default api