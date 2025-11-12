import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface Insight {
  title: string;
  message: string;
  detail: string;
}

interface AIInsightsProps {
  insights: Insight[];
}

const AIInsights = ({ insights }: AIInsightsProps) => {
  const [active, setActive] = useState<Insight | null>(null);

  return (
    <div className="rounded-[32px] border border-white/10 bg-black/30 p-6">
      <div className="flex items-center gap-2 text-white">
        <Sparkles className="h-4 w-4 text-invest" />
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Insights IA</p>
      </div>
      <div className="mt-4 grid gap-4">
        {insights.map((insight) => (
          <button
            key={insight.title}
            type="button"
            className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left text-sm text-white hover:bg-white/10"
            onClick={() => setActive(insight)}
          >
            <p className="text-xs text-white/60">{insight.title}</p>
            <p className="text-base font-semibold">{insight.message}</p>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            key={active.title}
            className="mt-4 rounded-2xl bg-white/5 p-4 text-sm text-white/80"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <div className="flex items-center justify-between">
              <p className="font-semibold">{active.title}</p>
              <button type="button" className="text-xs text-white/60" onClick={() => setActive(null)}>
                Fermer
              </button>
            </div>
            <p className="mt-2">{active.detail}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIInsights;
