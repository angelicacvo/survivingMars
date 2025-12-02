import { Wind, Droplets, Apple, Wrench, BarChart3 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CircularProgress } from './CircularProgress';
import type { Resource, ResourceCategory } from '@/types/resource';
import { cn } from '@/lib/utils';

interface ResourceCardProps {
  resource: Resource;
  onUpdate: (resource: Resource) => void;
  onShowChart: (resource: Resource) => void;
}

const categoryIcons: Record<ResourceCategory, React.ReactNode> = {
  oxygen: <Wind className="h-5 w-5" />,
  water: <Droplets className="h-5 w-5" />,
  food: <Apple className="h-5 w-5" />,
  spare_parts: <Wrench className="h-5 w-5" />,
};

const categoryColors: Record<ResourceCategory, string> = {
  oxygen: 'text-space-cyan',
  water: 'text-space-blue',
  food: 'text-success',
  spare_parts: 'text-warning',
};

export function ResourceCard({ resource, onUpdate, onShowChart }: ResourceCardProps) {
  const percentage = (resource.quantity / resource.maxLevel) * 100;

  const getStatusBadge = () => {
    switch (resource.status) {
      case 'critical':
        return (
          <Badge variant="destructive" className="animate-pulse-glow">
            Crítico
          </Badge>
        );
      case 'low':
        return <Badge className="bg-warning text-warning-foreground">Bajo</Badge>;
      default:
        return <Badge className="bg-success text-success-foreground">Normal</Badge>;
    }
  };

  const getCardGlow = () => {
    switch (resource.status) {
      case 'critical': return 'glow-red';
      case 'low': return 'glow-warning';
      default: return '';
    }
  };

  return (
    <Card 
      className={cn(
        "relative overflow-hidden transition-all duration-300 hover:scale-[1.02] cursor-pointer",
        "bg-card/80 backdrop-blur-sm border-border/50",
        "hover:border-primary/50 hover:glow-orange",
        getCardGlow()
      )}
      onClick={() => onUpdate(resource)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
      
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg bg-muted", categoryColors[resource.category])}>
              {categoryIcons[resource.category]}
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{resource.name}</h3>
              <p className="text-xs text-muted-foreground capitalize">
                {resource.category?.replace('_', ' ') || 'Sin categoría'}
              </p>
            </div>
          </div>
          {getStatusBadge()}
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-4xl font-bold text-foreground tabular-nums">
              {resource.quantity.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">{resource.unit}</div>
          </div>
          
          <CircularProgress 
            value={percentage} 
            status={resource.status}
            size={80}
            strokeWidth={6}
          />
        </div>

        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Mín: {resource.minLevel.toLocaleString()}</span>
            <span className="text-destructive">Crítico: {resource.criticalLevel.toLocaleString()}</span>
            <span>Máx: {resource.maxLevel.toLocaleString()}</span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="absolute top-2 right-2 text-muted-foreground hover:text-primary"
          onClick={(e) => {
            e.stopPropagation();
            onShowChart(resource);
          }}
        >
          <BarChart3 className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
