import { useState } from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import toast from 'react-hot-toast';

const positions = [
  { ticker: 'ETF-WLTH', type: 'ETF', quantity: 35, value: 5200, change: 8.1 },
  { ticker: 'MSFT', type: 'Action', quantity: 12, value: 5136, change: 12.9 },
  { ticker: 'BTC', type: 'Crypto', quantity: 0.6, value: 37800, change: 6.2 },
];

const history = Array.from({ length: 12 }).map((_, idx) => ({ month: `M${idx + 1}`, value: 32000 + idx * 1100 }));

const InvestmentsPage = () => {
  const [filter, setFilter] = useState<'Tous' | 'ETF' | 'Action' | 'Crypto'>('Tous');

  const filteredPositions = filter === 'Tous' ? positions : positions.filter((item) => item.type === filter);
  const totalValue = filteredPositions.reduce((sum, pos) => sum + pos.value, 0);

  const handleOptimize = () => {
    toast('Rééquilibrage proposé : +10 % ETF Monde, -5 % Crypto.');
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-[28px] border border-white/10 bg-black/30 px-5 py-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Portefeuille total</p>
          <p className="mt-2 text-3xl font-semibold text-white">€{totalValue.toLocaleString('fr-FR')}</p>
          <p className="text-xs text-emerald-300">+€740 ce mois</p>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-black/30 px-5 py-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Plan mensuel</p>
          <p className="mt-2 text-3xl font-semibold text-white">€1 200</p>
          <p className="text-xs text-white/60">ETF Monde 60 %, Actions 30 %, Crypto 10 %</p>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-black/30 px-5 py-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Variation 12 mois</p>
          <p className="mt-2 text-3xl font-semibold text-white">+12.4 %</p>
          <button type="button" className="mt-2 text-xs text-invest" onClick={handleOptimize}>
            Optimiser mon plan
          </button>
        </div>
      </section>

      <section className="rounded-[28px] border border-white/10 bg-black/30 p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Répartition</p>
          <div className="flex gap-2 text-xs">
            {['Tous', 'ETF', 'Action', 'Crypto'].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setFilter(label as typeof filter)}
                className={`rounded-full px-3 py-1 ${filter === label ? 'bg-invest text-white' : 'text-white/60'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm text-white/80">
            <thead className="text-left text-white/50">
              <tr>
                <th className="pb-2">Ticker</th>
                <th className="pb-2">Type</th>
                <th className="pb-2">Quantité</th>
                <th className="pb-2">Valeur</th>
                <th className="pb-2">Gain/Perte</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPositions.map((pos) => (
                <tr key={pos.ticker}>
                  <td className="py-3 font-semibold">{pos.ticker}</td>
                  <td>{pos.type}</td>
                  <td>{pos.quantity}</td>
                  <td>€{pos.value.toLocaleString('fr-FR')}</td>
                  <td className={pos.change >= 0 ? 'text-emerald-300' : 'text-rose-300'}>{pos.change}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-[28px] border border-white/10 bg-black/30 p-5 lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Évolution 12 mois</p>
          <div className="mt-2 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history}>
                <XAxis dataKey="month" stroke="#3b82f6" tickLine={false} axisLine={false} />
                <YAxis stroke="#3b82f6" tickLine={false} axisLine={false} tickFormatter={(value) => `€${value / 1000}k`} />
                <Tooltip contentStyle={{ background: '#1a1334', border: 'none' }} formatter={(value: number) => [`€${value.toLocaleString('fr-FR')}`, 'Valeur']} />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="#1d4ed8" fillOpacity={0.25} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-black/30 p-5 lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Explication IA</p>
          <p className="mt-3 text-sm text-white/70">
            Ton portefeuille reste équilibré, mais le rendement crypto baisse de 2 %. FinanAI propose de renforcer l’ETF Monde et de réduire l’exposition crypto de 5 % jusqu’à stabilisation.
          </p>
          <button type="button" className="mt-4 rounded-full border border-white/20 px-4 py-2 text-xs text-white/80" onClick={handleOptimize}>
            Voir le plan détaillé
          </button>
        </div>
      </section>
    </div>
  );
};

export default InvestmentsPage;
