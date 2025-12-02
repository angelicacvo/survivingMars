import { useMemo } from 'react';
import { X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useResourceHistory } from '@/hooks/useResources';
import type { Resource } from '@/types/resource';

interface ResourceChartProps {
  resource: Resource | null;
  open: boolean;
  onClose: () => void;
}

export function ResourceChart({ resource, open, onClose }: ResourceChartProps) {
  const { data: history, isLoading } = useResourceHistory(resource?.id || '', 60);

  const chartData = useMemo(() => {
    if (!history || !Array.isArray(history)) return [];
    return history.map((h) => ({
      time: format(new Date(h.timestamp), 'HH:mm'),
      quantity: h.quantity,
      fullTime: format(new Date(h.timestamp), 'dd/MM HH:mm'),
    })).reverse();
  }, [history]);

  const getLineColor = () => {
    if (!resource) return '#00d9ff';
    switch (resource.category) {
      case 'oxygen': return '#00d9ff';
      case 'water': return '#0ea5e9';
      case 'food': return '#10b981';
      case 'spare_parts': return '#f59e0b';
      default: return '#00d9ff';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="text-gradient-cyan">
              Historial: {resource?.name}
            </span>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="h-[400px] w-full mt-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          ) : chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => value.toLocaleString()}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                  formatter={(value: number) => [
                    `${value.toLocaleString()} ${resource?.unit || ''}`,
                    'Cantidad'
                  ]}
                  labelFormatter={(_, payload) => payload[0]?.payload?.fullTime || ''}
                />
                <Line
                  type="monotone"
                  dataKey="quantity"
                  stroke={getLineColor()}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6, fill: getLineColor() }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              No hay datos históricos disponibles
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
