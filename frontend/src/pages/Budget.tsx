import { useState } from 'react';
import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import toast from 'react-hot-toast';
import api from '../lib/api';

const initialCategories = [
  { key: 'housing', label: 'Logement', value: 950 },
  { key: 'food', label: 'Alimentation', value: 420 },
  { key: 'lifestyle', label: 'Lifestyle', value: 380 },
  { key: 'transport', label: 'Transport', value: 160 },
  { key: 'projects', label: 'Projets persos', value: 250 },
];

const colorScale = ['#a855f7', '#c084fc', '#7c3aed', '#6b21a8', '#f472b6'];

const BudgetPage = () => {
  const [salary, setSalary] = useState(3200);
  const [categories, setCategories] = useState(initialCategories);
  const [recommended, setRecommended] = useState(initialCategories.map((cat) => ({ ...cat })));
  const [loading, setLoading] = useState(false);

  const totalSpent = categories.reduce((sum, cat) => sum + cat.value, 0);

  const handleCategoryChange = (key: string, value: number) => {
    setCategories((prev) => prev.map((cat) => (cat.key === key ? { ...cat, value } : cat)));
  };

  const handleAutoDistribute = async () => {
    setLoading(true);
    try {
      const payload = {
        income: salary,
        expenses: categories.map((cat) => ({ category: cat.label, actual: cat.value })),
        goals: [
          { name: 'Épargne', targetAmount: 0.2 * salary, priority: 'high' },
          { name: 'Investissements', targetAmount: 0.25 * salary, priority: 'medium' },
        ],
      };
      const { data } = await api.post('/budget/allocate', payload);
      const next = data.allocations?.length
        ? data.allocations.map((item: any, index: number) => ({
            key: categories[index]?.key || `cat-${index}`,
            label: item.name,
            value: Math.round(item.recommended),
          }))
        : recommended;
      setRecommended(next);
      toast.success('Répartition IA actualisée');
    } catch (error) {
      console.error(error);
      toast.error("Impossible d'appeler l'IA pour le moment");
    } finally {
      setLoading(false);
    }
  };

  const aiSummary = (() => {
    const savings = Math.round(salary * 0.18);
    const invest = Math.round(salary * 0.25);
    const spend = salary - savings - invest;
    return `Tu peux économiser ~${Math.round((savings / salary) * 100)} %, investir ${Math.round(
      (invest / salary) * 100
    )} % et garder ${Math.round((spend / salary) * 100)} % pour tes dépenses.`;
  })();

  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-[28px] border border-white/10 bg-black/30 p-5">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Salaire mensuel</p>
          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value))}
            className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-lg font-semibold text-white"
          />
          <p className="mt-2 text-sm text-white/60">Renseigne ton revenu net pour calibrer l’IA.</p>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-black/30 p-5 text-sm text-white/70">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Objectifs court terme</p>
          <ul className="mt-3 space-y-2">
            <li className="rounded-2xl border border-white/10 bg-white/5 p-3">
              Voyage Tokyo · économise 500 € d’ici 3 mois.
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-3">
              Apport logement · mets 250 € de côté par mois.
            </li>
          </ul>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-12">
        <div className="col-span-12 lg:col-span-7 rounded-[28px] border border-white/10 bg-black/30 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Dépenses courantes</p>
              <p className="text-sm text-white/70">Total saisi : €{totalSpent.toLocaleString('fr-FR')}</p>
            </div>
            <button
              type="button"
              onClick={handleAutoDistribute}
              className="rounded-full bg-budget/20 px-4 py-2 text-xs font-semibold text-white"
              disabled={loading}
            >
              {loading ? 'Répartition...' : 'Répartir automatiquement'}
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {categories.map((cat) => (
              <div key={cat.key} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                <span>{cat.label}</span>
                <input
                  type="number"
                  value={cat.value}
                  onChange={(e) => handleCategoryChange(cat.key, Number(e.target.value))}
                  className="w-24 rounded-xl border border-white/10 bg-black/40 px-3 py-1 text-right"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5 rounded-[28px] border border-white/10 bg-black/30 p-5">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Répartition IA</p>
          <div className="mt-4 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={recommended} dataKey="value" nameKey="label" innerRadius={60} outerRadius={90} paddingAngle={2}>
                  {recommended.map((_, index) => (
                    <Cell key={recommended[index].label} fill={colorScale[index % colorScale.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1334', border: 'none' }} formatter={(value: number, name: string) => [`€${value.toLocaleString('fr-FR')}`, name]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-sm text-white/60">{aiSummary}</p>
        </div>
      </section>

      <section className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm text-white/80">
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Analyse IA</p>
        <p className="mt-3">
          Tes priorités actuelles : renforcer l’épargne projet (18 %), consolider ton plan d’investissement (25 %) et garder 57 % pour les dépenses essentielles. Ajuste tes montants si ton salaire varie.
        </p>
      </section>
    </div>
  );
};

export default BudgetPage;
