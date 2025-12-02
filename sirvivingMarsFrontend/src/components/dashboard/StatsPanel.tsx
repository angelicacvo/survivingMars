import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useResourceStats } from '@/hooks/useResources';
import type { Resource } from '@/types/resource';
import { cn } from '@/lib/utils';

interface StatsPanelProps {
  resources: Resource[];
}

function ResourceStatItem({ resource }: { resource: Resource }) {
  const { data: stats, isLoading } = useResourceStats(resource.id);

  const getTrendIcon = () => {
    if (!stats) return <Minus className="h-4 w-4 text-muted-foreground" />;
    switch (stats.trend) {
      case 'increasing': return <TrendingUp className="h-4 w-4 text-success" />;
      case 'decreasing': return <TrendingDown className="h-4 w-4 text-destructive" />;
      default: return <Minus className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getTrendColor = () => {
    if (!stats) return 'text-muted-foreground';
    switch (stats.trend) {
      case 'increasing': return 'text-success';
      case 'decreasing': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  if (isLoading) {
    return (
      <div className="p-3 rounded-lg bg-muted/30 animate-pulse">
        <div className="h-4 bg-muted rounded w-20 mb-2" />
        <div className="h-6 bg-muted rounded w-16" />
      </div>
    );
  }

  return (
    <div className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-foreground truncate">
          {resource.name}
        </span>
        {getTrendIcon()}
      </div>
      
      {stats && (
        <div className="space-y-1 text-xs text-muted-foreground">
          <div className="flex justify-between">
            <span>Promedio 24h:</span>
            <span className="text-foreground">
              {stats.average24h != null ? Math.round(stats.average24h).toLocaleString() : 'N/A'}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Mín/Máx:</span>
            <span className="text-foreground">
              {stats.min24h != null && stats.max24h != null 
                ? `${stats.min24h.toLocaleString()} / ${stats.max24h.toLocaleString()}` 
                : 'N/A'}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Cambio:</span>
            <span className={cn("font-medium", getTrendColor())}>
              {stats.percentageChange != null 
                ? `${stats.percentageChange > 0 ? '+' : ''}${stats.percentageChange.toFixed(1)}%` 
                : 'N/A'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function StatsPanel({ resources }: StatsPanelProps) {
  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Activity className="h-5 w-5 text-primary" />
          Estadísticas 24h
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {resources.map((resource) => (
            <ResourceStatItem key={resource.id} resource={resource} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
