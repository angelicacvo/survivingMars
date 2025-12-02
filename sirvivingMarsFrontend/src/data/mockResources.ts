import type { Resource, ResourceHistory, ResourceStats, AlertResource } from '@/types/resource';

export const mockResources: Resource[] = [
  {
    id: '1',
    name: 'Tanque Principal O2',
    category: 'oxygen',
    quantity: 17000,
    unit: 'L',
    minLevel: 5000,
    criticalLevel: 8000,
    maxLevel: 25000,
    status: 'normal',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Reserva Agua Potable',
    category: 'water',
    quantity: 4500,
    unit: 'L',
    minLevel: 2000,
    criticalLevel: 3000,
    maxLevel: 15000,
    status: 'low',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Suministros Alimenticios',
    category: 'food',
    quantity: 180,
    unit: 'kg',
    minLevel: 100,
    criticalLevel: 150,
    maxLevel: 500,
    status: 'critical',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Piezas de Repuesto',
    category: 'spare_parts',
    quantity: 245,
    unit: 'units',
    minLevel: 50,
    criticalLevel: 100,
    maxLevel: 500,
    status: 'normal',
    lastUpdated: new Date().toISOString(),
  },
];

export const mockAlerts: AlertResource[] = mockResources
  .filter((r) => r.status === 'critical')
  .map((r) => ({
    id: r.id,
    name: r.name,
    category: r.category,
    quantity: r.quantity,
    criticalLevel: r.criticalLevel,
    status: r.status,
  }));

export function generateMockHistory(resourceId: string): ResourceHistory[] {
  const now = Date.now();
  const resource = mockResources.find((r) => r.id === resourceId);
  const baseValue = resource?.quantity || 10000;
  
  return Array.from({ length: 60 }, (_, i) => ({
    id: `${resourceId}-${i}`,
    resourceId,
    quantity: baseValue + Math.sin(i * 0.2) * (baseValue * 0.1) + (Math.random() - 0.5) * (baseValue * 0.05),
    timestamp: new Date(now - (59 - i) * 60000).toISOString(),
  }));
}

export function generateMockStats(resourceId: string): ResourceStats {
  const resource = mockResources.find((r) => r.id === resourceId);
  const baseValue = resource?.quantity || 10000;
  
  return {
    resourceId,
    average24h: baseValue * 0.95,
    min24h: baseValue * 0.85,
    max24h: baseValue * 1.1,
    trend: Math.random() > 0.5 ? 'increasing' : Math.random() > 0.5 ? 'decreasing' : 'stable',
    percentageChange: (Math.random() - 0.5) * 10,
  };
}
