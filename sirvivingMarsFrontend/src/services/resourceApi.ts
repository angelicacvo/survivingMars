import { API_URL } from '@/config/api';
import type { Resource, ResourceHistory, ResourceStats, AlertResource, ResourceCategory } from '@/types/resource';

async function fetchWithError<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export const resourceApi = {
  getAll: (): Promise<Resource[]> => 
    fetchWithError<Resource[]>(`${API_URL}/resources`),

  getAlerts: (): Promise<AlertResource[]> => 
    fetchWithError<AlertResource[]>(`${API_URL}/resources/alerts`),

  getHistory: (id: string, limit: number = 60): Promise<ResourceHistory[]> => 
    fetchWithError<ResourceHistory[]>(`${API_URL}/resources/${id}/history?limit=${limit}`),

  getStats: (id: string): Promise<ResourceStats> => 
    fetchWithError<ResourceStats>(`${API_URL}/resources/${id}/stats`),

  updateQuantity: (id: string, quantity: number): Promise<Resource> => 
    fetchWithError<Resource>(`${API_URL}/resources/${id}/update-quantity`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    }),

  getByCategory: (category: ResourceCategory): Promise<Resource[]> => 
    fetchWithError<Resource[]>(`${API_URL}/resources/category/${category}`),
};
