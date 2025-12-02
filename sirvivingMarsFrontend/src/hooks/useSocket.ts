import { useEffect, useState, useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { SOCKET_URL } from '@/config/api';
import type { Resource, WebSocketMessage } from '@/types/resource';
import { mockResources } from '@/data/mockResources';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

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

  const handleInitialData = useCallback((data: WebSocketMessage) => {
    setResources(data.resources);
    setLastUpdate(new Date(data.timestamp));
  }, []);

  const handleUpdate = useCallback((data: WebSocketMessage) => {
    setResources(data.resources);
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
