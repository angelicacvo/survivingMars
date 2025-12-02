import { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { AlertResource } from '@/types/resource';
import { cn } from '@/lib/utils';

interface AlertBannerProps {
  alerts: AlertResource[];
}

export function AlertBanner({ alerts }: AlertBannerProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Validar que alerts sea un array
  if (!Array.isArray(alerts) || alerts.length === 0) return null;

  return (
    <div className="bg-destructive/10 border border-destructive/30 rounded-lg mb-6 overflow-hidden animate-fade-in">
      <div 
        className="flex items-center justify-between p-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <AlertTriangle className="h-6 w-6 text-destructive animate-pulse" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full animate-ping" />
          </div>
          <div>
            <span className="font-semibold text-destructive">
              ¡Alerta! Recursos Críticos
            </span>
            <Badge className="ml-2 bg-destructive text-destructive-foreground">
              {alerts.length}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground"
            onClick={(e) => {
              e.stopPropagation();
              setSoundEnabled(!soundEnabled);
            }}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </Button>
          {isExpanded ? (
            <ChevronUp className="h-5 w-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
      </div>

      <div className={cn(
        "grid transition-all duration-300",
        isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}>
        <div className="overflow-hidden">
          <div className="px-4 pb-4 space-y-2">
            {alerts.map((alert) => (
              <div 
                key={alert.id}
                className="flex items-center justify-between p-3 rounded-md bg-destructive/5 border border-destructive/20"
              >
                <div>
                  <span className="font-medium text-foreground">{alert.name}</span>
                  <span className="text-sm text-muted-foreground ml-2">
                    ({alert.category.replace('_', ' ')})
                  </span>
                </div>
                <div className="text-sm">
                  <span className="text-destructive font-semibold">
                    {alert.quantity.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">
                    {' '}/ {alert.criticalLevel.toLocaleString()} crítico
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
