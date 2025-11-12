import { PlugZap } from 'lucide-react';

interface AutomationHeaderProps {
  onCreate: () => void;
}

const AutomationHeader = ({ onCreate }: AutomationHeaderProps) => (
  <div className="flex flex-col gap-4 rounded-[32px] border border-white/10 bg-black/30 p-6 shadow-glow md:flex-row md:items-center md:justify-between">
    <div className="flex items-center gap-3">
      <PlugZap className="h-5 w-5 text-automation" />
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Automatisation & intégrations</p>
        <h2 className="text-2xl font-semibold">Workflows, services connectés, exports</h2>
      </div>
    </div>
    <button type="button" onClick={onCreate} className="rounded-full bg-automation/20 px-4 py-2 text-sm font-semibold text-white shadow-glow">
      + Nouvelle automatisation
    </button>
  </div>
);

export default AutomationHeader;
