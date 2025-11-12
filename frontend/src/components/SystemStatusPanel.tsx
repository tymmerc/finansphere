import { Activity, CloudCog, PlugZap, Server } from 'lucide-react';

interface SystemStatusPanelProps {
  onClose?: () => void;
}

const statuses = [
  { label: 'Valeur portefeuille', value: '€58 200', detail: '+€740 ce mois', color: 'bg-emerald-400' },
  { label: 'Sync Trade Republic', value: '10h45', detail: 'Dernière mise à jour', color: 'bg-emerald-300' },
  { label: 'Automatisation n8n', value: '4 workflows', detail: '1 en veille', color: 'bg-amber-300' },
  { label: 'Échéance plan', value: 'Palier T4 · 15 nov', detail: '+€4 800 requis', color: 'bg-budget' },
];

const SystemStatusPanel = ({ onClose }: SystemStatusPanelProps) => (
  <div className="w-full max-w-xl rounded-[32px] border border-white/10 bg-black/30 p-5 text-white shadow-glow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">État global</p>
        <h3 className="text-lg font-semibold">Pulse système</h3>
      </div>
      {onClose && (
        <button type="button" className="text-xs text-white/60 hover:text-white" onClick={onClose}>
          Fermer
        </button>
      )}
    </div>
    <div className="mt-3 space-y-3 text-sm">
      {statuses.map((status) => (
        <div key={status.label} className="rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <span className={`h-2 w-2 rounded-full ${status.color}`} />
            <p className="text-white/70">{status.label}</p>
          </div>
          <p className="mt-1 text-base font-semibold">{status.value}</p>
          <p className="text-xs text-white/50">{status.detail}</p>
        </div>
      ))}
    </div>
    <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/70">
      <div className="flex items-center gap-2 text-white">
        <Activity className="h-4 w-4 text-emerald-300" /> Monitoring en direct
      </div>
      <div className="flex items-center gap-2">
        <Server className="h-4 w-4 text-blue-300" /> Trade Republic : <span className="text-emerald-300">OK</span>
      </div>
      <div className="flex items-center gap-2">
        <PlugZap className="h-4 w-4 text-automation" /> n8n : <span className="text-amber-300">1 en attente</span>
      </div>
      <div className="flex items-center gap-2">
        <CloudCog className="h-4 w-4 text-white" /> Notion Hub : <span className="text-white">Sync 08h</span>
      </div>
    </div>
  </div>
);

export default SystemStatusPanel;
