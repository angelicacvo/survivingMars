import { API_URL } from '@/config/api';
import type { Resource, ResourceHistory, ResourceStats, AlertResource, ResourceCategory } from '@/types/resource';

// Función para transformar los datos del backend al formato del frontend
const transformBackendResource = (backendResource: any): Resource => {
  return {
    id: String(backendResource.id),
    name: backendResource.resourceData?.name || 'Unknown',
    category: backendResource.resourceData?.category || 'oxygen',
    quantity: backendResource.quantity || 0,
    unit: backendResource.unit || 'units',
    minLevel: backendResource.minimumLevel || 0,
    criticalLevel: backendResource.criticalLevel || 0,
    maxLevel: backendResource.maximumLevel || 100,
    status: backendResource.status || 'normal',
    lastUpdated: backendResource.updatedAt || new Date().toISOString(),
  };
};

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
  getAll: async (): Promise<Resource[]> => {
    const data = await fetchWithError<any[]>(`${API_URL}/resources`);
    return data.map(transformBackendResource);
  },

  getAlerts: async (): Promise<AlertResource[]> => {
    const data = await fetchWithError<any[]>(`${API_URL}/resources/alerts`);
    return data.map((item: any) => ({
      id: String(item.id),
      name: item.resourceData?.name || 'Unknown',
      category: item.resourceData?.category || 'oxygen',
      quantity: item.quantity || 0,
      criticalLevel: item.criticalLevel || 0,
      status: item.status || 'critical',
    }));
  },

  getHistory: (id: string, limit: number = 60): Promise<ResourceHistory[]> => 
    fetchWithError<ResourceHistory[]>(`${API_URL}/resources/${id}/history?limit=${limit}`),

  getStats: (id: string): Promise<ResourceStats> => 
    fetchWithError<ResourceStats>(`${API_URL}/resources/${id}/stats`),

  updateQuantity: async (id: string, quantity: number): Promise<Resource> => {
    const data = await fetchWithError<any>(`${API_URL}/resources/${id}/update-quantity`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
    return transformBackendResource(data);
  },

  getByCategory: async (category: ResourceCategory): Promise<Resource[]> => {
    const data = await fetchWithError<any[]>(`${API_URL}/resources/category/${category}`);
    return data.map(transformBackendResource);
  },
};
