import { ReactNode } from 'react';

interface IntegrationItem {
  label: string;
  status: string;
  detail: string;
  icon: ReactNode;
}

interface IntegrationsGridProps {
  items: IntegrationItem[];
}

const IntegrationsGrid = ({ items }: IntegrationsGridProps) => (
  <div className="rounded-[32px] border border-white/10 bg-black/30 p-6">
    <p className="text-xs uppercase tracking-[0.4em] text-white/60">Services connectés</p>
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      {items.map((integration) => (
        <div key={integration.label} className="flex items-center justify-between rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/10 p-2">{integration.icon}</div>
            <div>
              <p className="font-semibold">{integration.label}</p>
              <p className="text-xs text-white/60">{integration.detail}</p>
            </div>
          </div>
          <span className="text-xs text-white/70">{integration.status}</span>
        </div>
      ))}
    </div>
  </div>
);

export default IntegrationsGrid;
