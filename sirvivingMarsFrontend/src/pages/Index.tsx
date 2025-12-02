import { useState, useMemo } from 'react';
import { Header } from '@/components/dashboard/Header';
import { Footer } from '@/components/dashboard/Footer';
import { ResourceCard } from '@/components/dashboard/ResourceCard';
import { AlertBanner } from '@/components/dashboard/AlertBanner';
import { CategoryFilter } from '@/components/dashboard/CategoryFilter';
import { StatsPanel } from '@/components/dashboard/StatsPanel';
import { ResourceChart } from '@/components/dashboard/ResourceChart';
import { UpdateModal } from '@/components/dashboard/UpdateModal';
import { useSocket } from '@/hooks/useSocket';
import { useResourceAlerts } from '@/hooks/useResources';
import type { Resource, ResourceCategory } from '@/types/resource';
import { Loader2 } from 'lucide-react';

const Index = () => {
  const { resources, isConnected, lastUpdate } = useSocket();
  const { data: alerts = [] } = useResourceAlerts();
  
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | 'all'>('all');
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [chartResource, setChartResource] = useState<Resource | null>(null);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isChartOpen, setIsChartOpen] = useState(false);

  const filteredResources = useMemo(() => {
    if (selectedCategory === 'all') return resources;
    return resources.filter((r) => r.category === selectedCategory);
  }, [resources, selectedCategory]);

  const handleOpenUpdate = (resource: Resource) => {
    setSelectedResource(resource);
    setIsUpdateModalOpen(true);
  };

  const handleOpenChart = (resource: Resource) => {
    setChartResource(resource);
    setIsChartOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-space stars-bg">
      <Header isConnected={isConnected} lastUpdate={lastUpdate} />

      <main className="flex-1 container mx-auto px-4 py-8">
        <AlertBanner alerts={alerts} />

        <CategoryFilter 
          selected={selectedCategory} 
          onChange={setSelectedCategory} 
        />

        {resources.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
            <p className="text-muted-foreground">Conectando con el servidor...</p>
            <p className="text-sm text-muted-foreground mt-2">
              Asegúrate de que el backend NestJS esté corriendo en localhost:3001
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  onUpdate={handleOpenUpdate}
                  onShowChart={handleOpenChart}
                />
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No hay recursos en esta categoría
              </div>
            )}

            <StatsPanel resources={resources} />
          </>
        )}
      </main>

      <Footer />

      <UpdateModal
        resource={selectedResource}
        open={isUpdateModalOpen}
        onClose={() => {
          setIsUpdateModalOpen(false);
          setSelectedResource(null);
        }}
      />

      <ResourceChart
        resource={chartResource}
        open={isChartOpen}
        onClose={() => {
          setIsChartOpen(false);
          setChartResource(null);
        }}
      />
    </div>
  );
};

export default Index;
