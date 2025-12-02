import { Wind, Droplets, Apple, Wrench, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ResourceCategory } from '@/types/resource';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selected: ResourceCategory | 'all';
  onChange: (category: ResourceCategory | 'all') => void;
}

const categories: { key: ResourceCategory | 'all'; label: string; icon: React.ReactNode }[] = [
  { key: 'all', label: 'Todos', icon: <LayoutGrid className="h-4 w-4" /> },
  { key: 'oxygen', label: 'Oxígeno', icon: <Wind className="h-4 w-4" /> },
  { key: 'water', label: 'Agua', icon: <Droplets className="h-4 w-4" /> },
  { key: 'food', label: 'Alimentos', icon: <Apple className="h-4 w-4" /> },
  { key: 'spare_parts', label: 'Repuestos', icon: <Wrench className="h-4 w-4" /> },
];

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {categories.map((cat) => (
        <Button
          key={cat.key}
          variant={selected === cat.key ? 'default' : 'outline'}
          size="sm"
          className={cn(
            "transition-all duration-300",
            selected === cat.key 
              ? "bg-primary text-primary-foreground glow-orange" 
              : "bg-card/50 border-border hover:border-primary/50"
          )}
          onClick={() => onChange(cat.key)}
        >
          {cat.icon}
          <span className="ml-2">{cat.label}</span>
        </Button>
      ))}
    </div>
  );
}
