import axios from 'axios'
import { API_BASE_URL } from './utils/config'

const api = axios.create({ baseURL: API_BASE_URL })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ordens-token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const register = async (user) => {
  const response = await api.post('/auth/register', user)
  return response.data
}

export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials)
  return response.data
}

export const getCurrentUser = async () => {
  const response = await api.get('/auth/me')
  return response.data
}

export const getOrders = async (filters = {}) => {
  const response = await api.get('/ordens', { params: filters })
  return response.data
}

export const getOrder = async (id) => {
  const response = await api.get(`/ordens/${id}`)
  return response.data
}

export const createOrder = (order) => api.post('/ordens', order)

export const updateOrder = (id, order) => api.put(`/ordens/${id}`, order)

export const updateOrderStatus = (id, status) =>
  api.patch(`/ordens/${id}/status`, { status })

export const deleteOrder = (id) => api.delete(`/ordens/${id}`)
