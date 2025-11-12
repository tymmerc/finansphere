import { CheckCircle2, RefreshCw, TriangleAlert, Zap } from 'lucide-react';

interface WorkflowItem {
  name: string;
  lastRun: string;
  description: string;
  status: 'online' | 'idle' | 'error';
}

interface WorkflowListProps {
  items: WorkflowItem[];
  syncing?: string | null;
  onResync?: (name: string) => void;
}

const statusIcon = {
  online: <CheckCircle2 className="h-4 w-4 text-automation" />,
  idle: <Zap className="h-4 w-4 text-amber-300" />,
  error: <TriangleAlert className="h-4 w-4 text-rose-400" />,
};

const WorkflowList = ({ items, syncing, onResync }: WorkflowListProps) => (
  <div className="rounded-[32px] border border-white/10 bg-black/30 p-6">
    <div className="flex items-center justify-between">
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Workflows actifs</p>
      <span className="text-xs text-white/40">{items.length} connectés</span>
    </div>
    <div className="mt-4 space-y-3">
      {items.map((wf) => (
        <div key={wf.name} className="flex flex-col gap-3 rounded-2xl bg-white/5 p-4 text-white md:flex-row md:items-center md:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold">
              {statusIcon[wf.status]}
              {wf.name}
            </p>
            <p className="text-xs text-white/60">{wf.description}</p>
            <p className="text-xs text-white/40">Dernière exécution : {wf.lastRun}</p>
          </div>
          {onResync && (
            <button
              type="button"
              onClick={() => onResync(wf.name)}
              disabled={syncing === wf.name}
              className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase"
            >
              {syncing === wf.name ? (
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

export default WorkflowList;
