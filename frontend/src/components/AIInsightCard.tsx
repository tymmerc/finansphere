import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface AIInsightCardProps {
  title: string;
  message: string;
  explanation: string;
}

const AIInsightCard = ({ title, message, explanation }: AIInsightCardProps) => {
  const [showExplanation, setShowExplanation] = useState(false);

  return (
    <div className="rounded-[32px] border border-white/5 bg-budget/10 p-6 text-white">
      <div className="flex items-center gap-3">
        <Sparkles className="h-5 w-5 text-budget" />
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">{title}</p>
          <p className="text-xl font-semibold">{message}</p>
        </div>
      </div>
      <button
        type="button"
        className="mt-3 text-sm text-budget hover:underline"
        onClick={() => setShowExplanation((prev) => !prev)}
      >
        💡 Voir l'explication IA
      </button>
      <AnimatePresence>
        {showExplanation && (
          <motion.p
            key="explanation"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="mt-3 text-sm text-white/80"
          >
            {explanation}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIInsightCard;
