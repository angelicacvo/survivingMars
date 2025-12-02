export type ResourceCategory = 'oxygen' | 'water' | 'food' | 'spare_parts';

export type ResourceStatus = 'normal' | 'low' | 'critical';

export interface Resource {
  id: string;
  name: string;
  category: ResourceCategory;
  quantity: number;
  unit: string;
  minLevel: number;
  criticalLevel: number;
  maxLevel: number;
  status: ResourceStatus;
  lastUpdated: string;
}

export interface ResourceHistory {
  id: string;
  resourceId: string;
  quantity: number;
  timestamp: string;
}

export interface ResourceStats {
  resourceId: string;
  average24h: number;
  min24h: number;
  max24h: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  percentageChange: number;
}

export interface AlertResource {
  id: string;
  name: string;
  category: ResourceCategory;
  quantity: number;
  criticalLevel: number;
  status: ResourceStatus;
}

export interface WebSocketMessage {
  resources: Resource[];
  timestamp: string;
}
