import { Rocket, Wifi, WifiOff, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface HeaderProps {
  isConnected: boolean;
  lastUpdate: Date | null;
}

export function Header({ isConnected, lastUpdate }: HeaderProps) {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Rocket className="h-8 w-8 text-primary animate-float" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-mars-orange rounded-full animate-pulse-glow" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient-mars tracking-tight">
                ARES FRONTIER
              </h1>
              <p className="text-xs text-muted-foreground tracking-widest uppercase">
                Mission Control Center
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm">
              {isConnected ? (
                <>
                  <Wifi className="h-4 w-4 text-success" />
                  <span className="text-success">Conectado</span>
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                </>
              ) : (
                <>
                  <WifiOff className="h-4 w-4 text-destructive" />
                  <span className="text-destructive">Desconectado</span>
                </>
              )}
            </div>

            {lastUpdate && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Última actualización: {format(lastUpdate, 'HH:mm:ss')}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
