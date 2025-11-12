import { motion } from 'framer-motion';

interface PortfolioHeaderProps {
  totalValue: string;
  performance: string;
  monthlyPlan: string;
  nextMilestone: string;
  ruleStatus: string;
  onRuleInfo: () => void;
}

const PortfolioHeader = ({ totalValue, performance, monthlyPlan, nextMilestone, ruleStatus, onRuleInfo }: PortfolioHeaderProps) => (
  <motion.div layout className="grid gap-4 rounded-[32px] border border-white/10 bg-black/30 px-5 py-4 shadow-glow md:grid-cols-3">
    <div>
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Valeur portefeuille</p>
      <p className="mt-2 text-3xl font-semibold">{totalValue}</p>
      <p className="text-xs text-emerald-300">{performance}</p>
    </div>
    <div>
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Plan mensuel</p>
      <p className="mt-2 text-3xl font-semibold">{monthlyPlan}</p>
      <p className="text-xs text-white/60">Palier suivant : {nextMilestone}</p>
    </div>
    <div>
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Règle +10/+5€</p>
      <p className="mt-2 text-3xl font-semibold">{ruleStatus}</p>
      <button type="button" className="text-xs text-invest" onClick={onRuleInfo}>
        Voir le calcul IA
      </button>
    </div>
  </motion.div>
);

export default PortfolioHeader;
