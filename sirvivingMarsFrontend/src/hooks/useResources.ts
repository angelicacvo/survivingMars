import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { resourceApi } from '@/services/resourceApi';
import type { ResourceCategory } from '@/types/resource';
import { toast } from '@/hooks/use-toast';
import { mockResources, mockAlerts, generateMockHistory, generateMockStats } from '@/data/mockResources';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

export function useResources() {
  return useQuery({
    queryKey: ['resources'],
    queryFn: () => USE_MOCK_DATA ? Promise.resolve(mockResources) : resourceApi.getAll(),
    staleTime: 30000,
    refetchInterval: 60000,
  });
}

export function useResourcesByCategory(category: ResourceCategory | 'all') {
  return useQuery({
    queryKey: ['resources', 'category', category],
    queryFn: () => {
      if (USE_MOCK_DATA) {
        return Promise.resolve(
          category === 'all' 
            ? mockResources 
            : mockResources.filter(r => r.category === category)
        );
      }
      return category === 'all' 
        ? resourceApi.getAll() 
        : resourceApi.getByCategory(category);
    },
    staleTime: 30000,
  });
}

export function useResourceAlerts() {
  return useQuery({
    queryKey: ['resources', 'alerts'],
    queryFn: () => USE_MOCK_DATA ? Promise.resolve(mockAlerts) : resourceApi.getAlerts(),
    refetchInterval: 30000,
    initialData: [],
  });
}

export function useResourceHistory(resourceId: string, limit: number = 60) {
  return useQuery({
    queryKey: ['resources', resourceId, 'history', limit],
    queryFn: () => USE_MOCK_DATA 
      ? Promise.resolve(generateMockHistory(resourceId)) 
      : resourceApi.getHistory(resourceId, limit),
    enabled: !!resourceId,
    initialData: [],
  });
}

export function useResourceStats(resourceId: string) {
  return useQuery({
    queryKey: ['resources', resourceId, 'stats'],
    queryFn: () => USE_MOCK_DATA 
      ? Promise.resolve(generateMockStats(resourceId)) 
      : resourceApi.getStats(resourceId),
    enabled: !!resourceId,
  });
}

export function useUpdateQuantity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      resourceApi.updateQuantity(id, quantity),
    onMutate: async ({ id, quantity }) => {
      // Cancelar queries en curso
      await queryClient.cancelQueries({ queryKey: ['resources'] });
      
      // Snapshot del valor previo
      const previousResources = queryClient.getQueryData(['resources']);
      
      // Actualización optimista
      queryClient.setQueryData(['resources'], (old: any) => {
        if (!Array.isArray(old)) return old;
        return old.map((resource: any) => 
          resource.id === id 
            ? { ...resource, quantity }
            : resource
        );
      });
      
      return { previousResources };
    },
    onSuccess: () => {
      // Invalidar para obtener datos frescos del servidor
      queryClient.invalidateQueries({ queryKey: ['resources'] });
      queryClient.invalidateQueries({ queryKey: ['resources', 'alerts'] });
      
      toast({
        title: 'Recurso actualizado',
        description: 'La cantidad ha sido actualizada correctamente.',
      });
    },
    onError: (error: Error, variables, context: any) => {
      // Revertir en caso de error
      if (context?.previousResources) {
        queryClient.setQueryData(['resources'], context.previousResources);
      }
      
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    },
  });
}
