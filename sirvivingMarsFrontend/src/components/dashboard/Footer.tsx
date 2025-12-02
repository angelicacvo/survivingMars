import { Rocket } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Rocket className="h-4 w-4 text-primary" />
          <span>Mars Base</span>
          <span className="text-border">|</span>
          <span>ARES FRONTIER Mission Control © {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
