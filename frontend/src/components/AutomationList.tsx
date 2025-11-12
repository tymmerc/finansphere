import { CheckCircle2, Network, RefreshCw, XCircle } from 'lucide-react';

interface AutomationItem {
  name: string;
  lastRun: string;
  status: 'online' | 'error';
  description: string;
}

interface AutomationListProps {
  items: AutomationItem[];
  onResync?: (name: string) => void;
  syncing?: string | null;
}

const iconMap = {
  online: <CheckCircle2 className="h-4 w-4 text-automation" />,
  error: <XCircle className="h-4 w-4 text-rose-400" />,
};

const AutomationList = ({ items, onResync, syncing }: AutomationListProps) => (
  <div className="rounded-[32px] border border-white/5 bg-gradient-to-br from-automation/10 to-black/40 p-6">
    <div className="flex items-center gap-3">
      <Network className="h-5 w-5 text-automation" />
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">Automatisations</p>
        <p className="font-semibold text-white">Workflows actifs</p>
      </div>
    </div>
    <div className="mt-4 space-y-3">
      {items.map((item) => (
        <div key={item.name} className="flex items-center justify-between rounded-2xl bg-white/5 p-4 text-white">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold">
              {iconMap[item.status]}
              {item.name}
            </p>
            <p className="text-xs text-white/60">{item.description}</p>
            <p className="text-xs text-white/40">Dernière exécution : {item.lastRun}</p>
          </div>
          {onResync && (
            <button
              type="button"
              onClick={() => onResync(item.name)}
              className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-wide"
              disabled={syncing === item.name}
            >
              {syncing === item.name ? (
                <span className="flex items-center gap-2">
                  <RefreshCw className="h-3 w-3 animate-spin" /> Sync...
                </span>
              ) : (
                'Resync now'
              )}
            </button>
          )}
        </div>
      ))}
    </div>
  </div>
);

export default AutomationList;
