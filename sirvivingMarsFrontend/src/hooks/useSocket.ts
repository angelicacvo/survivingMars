import { useEffect, useState, useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { SOCKET_URL } from '@/config/api';
import type { Resource, WebSocketMessage } from '@/types/resource';
import { mockResources } from '@/data/mockResources';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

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

interface UseSocketReturn {
  resources: Resource[];
  isConnected: boolean;
  lastUpdate: Date | null;
  error: string | null;
}

export function useSocket(): UseSocketReturn {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null);

  const handleConnect = useCallback(() => {
    setIsConnected(true);
    setError(null);
    console.log('WebSocket connected');
  }, []);

  const handleDisconnect = useCallback(() => {
    setIsConnected(false);
    console.log('WebSocket disconnected');
  }, []);

  const handleWelcome = useCallback((data: { message: string }) => {
    console.log('Welcome message:', data.message);
  }, []);

  const handleInitialData = useCallback((data: any) => {
    console.log('Initial data received:', data);
    console.log('Number of resources:', data.resources?.length);
    if (data.resources?.length > 0) {
      console.log('First resource sample:', data.resources[0]);
    }
    const transformedResources = data.resources.map(transformBackendResource);
    console.log('Transformed resources:', transformedResources);
    setResources(transformedResources);
    setLastUpdate(new Date(data.timestamp));
  }, []);

  const handleUpdate = useCallback((data: any) => {
    console.log('Update received:', data);
    console.log('Number of resources in update:', data.resources?.length);
    const transformedResources = data.resources.map(transformBackendResource);
    console.log('Resources updated in real-time');
    setResources(transformedResources);
    setLastUpdate(new Date(data.timestamp));
  }, []);

  const handleError = useCallback((err: Error) => {
    setError(err.message);
    console.error('WebSocket error:', err);
  }, []);

  useEffect(() => {
    // Use mock data for demo purposes
    if (USE_MOCK_DATA) {
      setResources(mockResources);
      setIsConnected(true);
      setLastUpdate(new Date());
      return;
    }

    const socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('welcome', handleWelcome);
    socket.on('resources:initial', handleInitialData);
    socket.on('resources:update', handleUpdate);
    socket.on('connect_error', handleError);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('welcome', handleWelcome);
      socket.off('resources:initial', handleInitialData);
      socket.off('resources:update', handleUpdate);
      socket.off('connect_error', handleError);
      socket.disconnect();
    };
  }, [handleConnect, handleDisconnect, handleWelcome, handleInitialData, handleUpdate, handleError]);

  return { resources, isConnected, lastUpdate, error };
}
