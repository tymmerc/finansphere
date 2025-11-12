import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { Sparkles } from 'lucide-react';

const trendData = [
  { day: 'Lun', value: 62 },
  { day: 'Mar', value: 64 },
  { day: 'Mer', value: 66 },
  { day: 'Jeu', value: 65 },
  { day: 'Ven', value: 68 },
  { day: 'Sam', value: 70 },
  { day: 'Dim', value: 72 },
];

interface InsightsPanelProps {
  onClose?: () => void;
}

const InsightsPanel = ({ onClose }: InsightsPanelProps) => (
  <aside className="flex h-full flex-col rounded-[32px] border border-white/10 bg-white/5 p-5 text-white shadow-glow">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-budget" />
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">FinanAI Live Insights</p>
          <h3 className="text-lg font-semibold">Actions guidées</h3>
        </div>
      </div>
      {onClose && (
        <button type="button" className="text-xs text-white/60 hover:text-white" onClick={onClose}>
          Fermer
        </button>
      )}
    </div>
    <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white/80">
      Ton allocation actuelle est <span className="text-white">7 %</span> sous la cible. Rééquilibrage suggéré : <span className="text-budget">+5 % ETF Monde</span>.
    </div>
    <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Tendance 7 jours</p>
      <div className="mt-2 h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <XAxis dataKey="day" stroke="#A855F7" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: '#0f0c29', border: '1px solid rgba(255,255,255,0.08)' }} formatter={(value: number) => [`${value}%`, 'Score IA']} />
            <Line type="monotone" dataKey="value" stroke="#A855F7" strokeWidth={2} dot={{ r: 3, fill: '#fff' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div className="mt-4 space-y-3 text-sm text-white">
      <button type="button" className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
        Renforcer ETF
        <span className="text-xs text-white/60">+€120 / mois</span>
      </button>
      <button type="button" className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
        Rééquilibrer crypto
        <span className="text-xs text-white/60">-5 %</span>
      </button>
      <button type="button" className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
        Analyser cashflow
        <span className="text-xs text-white/60">3 écarts détectés</span>
      </button>
    </div>
    <div className="mt-auto rounded-2xl border border-white/10 bg-black/30 p-4 text-xs text-white/70">
      💡 Détails : Drift moyen 5 %, dépenses lifestyle +12 %. Ajustement progressif recommandé avant fin de mois.
    </div>
  </aside>
);

export default InsightsPanel;
