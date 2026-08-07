import axios from 'axios'
import type { ApiListResponse, ApiResponse } from '@/types/api'

const SESSION_KEY = 'dach-admin-session'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/v1',
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use((config) => {
  const rawSession = window.localStorage.getItem(SESSION_KEY)
  if (!rawSession) return config

  try {
    const session = JSON.parse(rawSession) as { token?: string }
    if (session.token) {
      config.headers.Authorization = `Bearer ${session.token}`
    }
  } catch {
    window.localStorage.removeItem(SESSION_KEY)
  }

  return config
})

export function unwrapData<T>(response: ApiResponse<T> | T): T {
  if (response && typeof response === 'object' && 'data' in response) {
    return (response as ApiResponse<T>).data
  }
  return response as T
}

export function unwrapList<T>(response: ApiListResponse<T> | ApiResponse<T[]> | T[]): T[] {
  if (Array.isArray(response)) return response
  if (response && typeof response === 'object' && 'data' in response) return response.data
  return []
}

export function valueOf<T>(record: Record<string, unknown>, ...keys: string[]): T | undefined {
  for (const key of keys) {
    const value = record[key]
    if (value !== undefined && value !== null) return value as T
  }
}
