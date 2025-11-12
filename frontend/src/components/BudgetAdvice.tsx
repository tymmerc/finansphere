import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BudgetAdviceProps {
  advice: string;
  rationale: string;
}

const BudgetAdvice = ({ advice, rationale }: BudgetAdviceProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-[32px] border border-white/10 bg-budget/10 p-5 text-white">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/70">Conseil IA du mois</p>
          <h3 className="text-2xl font-semibold">{advice}</h3>
        </div>
        <button type="button" onClick={() => setOpen((prev) => !prev)} className="text-sm text-white/80 hover:underline">
          💡 Voir explication IA
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mt-4 rounded-2xl bg-white/5 p-4 text-sm text-white/80"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
          >
            {rationale}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BudgetAdvice;
