import { HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface BudgetHeaderProps {
  kpis: { label: string; value: string; delta: string }[];
  onGuide: () => void;
}

const BudgetHeader = ({ kpis, onGuide }: BudgetHeaderProps) => (
  <motion.div
    layout
    className="grid gap-4 rounded-[32px] border border-white/10 bg-black/30 px-5 py-4 shadow-glow sm:grid-cols-3"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
  >
    {kpis.map((kpi) => (
      <div key={kpi.label} className="rounded-2xl bg-white/5 p-4">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">{kpi.label}</p>
        <p className="mt-2 text-2xl font-semibold">{kpi.value}</p>
        <p className="text-xs text-emerald-300">{kpi.delta}</p>
      </div>
    ))}
    <button
      type="button"
      className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 text-sm text-white/80 transition hover:bg-white/10"
      onClick={onGuide}
    >
      <HelpCircle className="h-4 w-4" />
      Guide rapide
    </button>
  </motion.div>
);

export default BudgetHeader;
