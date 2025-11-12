import { Loader2 } from 'lucide-react';

interface AllocationItem {
  label: string;
  key: string;
  value: number;
  max?: number;
}

interface BudgetIAAllocatorProps {
  items: AllocationItem[];
  loading: boolean;
  onAuto: () => void;
  onSave: () => void;
  onChange: (key: string, value: number) => void;
}

const BudgetIAAllocator = ({ items, loading, onAuto, onSave, onChange }: BudgetIAAllocatorProps) => (
  <div className="rounded-[32px] border border-white/10 bg-black/30 p-5">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Répartition automatique</p>
        <h2 className="text-xl font-semibold">Laisse FinanAI répartir ou ajuste catégorie par catégorie</h2>
      </div>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onAuto}
          disabled={loading}
          className="rounded-full bg-budget px-4 py-2 text-sm font-semibold text-white shadow-glow disabled:opacity-50"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Répartition...
            </span>
          ) : (
            'Répartir automatiquement'
          )}
        </button>
        <button type="button" onClick={onSave} className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/80">
          Ajuster manuellement
        </button>
      </div>
    </div>
    <div className="mt-6 space-y-4">
      {items.map((item) => (
        <div key={item.key} className="rounded-2xl bg-white/5 p-4">
          <div className="flex items-center justify-between text-sm">
            <p className="font-semibold">{item.label}</p>
            <span>{item.value}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={item.max ?? 60}
            value={item.value}
            onChange={(event) => onChange(item.key, Number(event.target.value))}
            className="w-full accent-budget"
          />
        </div>
      ))}
    </div>
  </div>
);

export default BudgetIAAllocator;
