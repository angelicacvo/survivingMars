import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUpdateQuantity } from '@/hooks/useResources';
import type { Resource } from '@/types/resource';

interface UpdateModalProps {
  resource: Resource | null;
  open: boolean;
  onClose: () => void;
}

export function UpdateModal({ resource, open, onClose }: UpdateModalProps) {
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');
  const updateMutation = useUpdateQuantity();

  useEffect(() => {
    if (resource) {
      setQuantity(resource.quantity.toString());
      setError('');
    }
  }, [resource]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resource) return;

    const newQuantity = parseFloat(quantity);

    if (isNaN(newQuantity)) {
      setError('Ingresa un número válido');
      return;
    }

    if (newQuantity < 0) {
      setError('La cantidad no puede ser negativa');
      return;
    }

    if (newQuantity > resource.maxLevel) {
      setError(`La cantidad máxima es ${resource.maxLevel.toLocaleString()}`);
      return;
    }

    try {
      await updateMutation.mutateAsync({ id: resource.id, quantity: newQuantity });
      onClose();
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-gradient-mars">
            Actualizar Recurso
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {resource?.name}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="current">Cantidad Actual</Label>
              <div className="p-3 rounded-md bg-muted/30 text-foreground font-medium">
                {resource?.quantity.toLocaleString()} {resource?.unit}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Nueva Cantidad</Label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setError('');
                }}
                placeholder="Ingresa la nueva cantidad"
                className="bg-muted/30 border-border"
              />
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>

            <div className="text-xs text-muted-foreground space-y-1">
              <p>Rango válido: 0 - {resource?.maxLevel.toLocaleString()} {resource?.unit}</p>
              <p>Nivel crítico: {resource?.criticalLevel.toLocaleString()} {resource?.unit}</p>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button 
              type="submit" 
              disabled={updateMutation.isPending}
              className="bg-primary hover:bg-primary/90"
            >
              {updateMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Actualizar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
