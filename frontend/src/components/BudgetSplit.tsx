import { useMemo } from 'react';
import { Area, AreaChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

interface CategorySlice {
  label: string;
  value: number;
  amount: number;
  delta: string;
}

interface HistoryPoint {
  month: string;
  amount: number;
}

interface BudgetSplitProps {
  categories: CategorySlice[];
  history: HistoryPoint[];
}

const pieColors = ['#C084FC', '#A855F7', '#7C3AED', '#5B21B6', '#F472B6', '#D946EF'];

const BudgetSplit = ({ categories, history }: BudgetSplitProps) => {
  const total = useMemo(() => categories.reduce((acc, cat) => acc + cat.amount, 0), [categories]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-[32px] border border-white/10 bg-black/30 p-5">
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Répartition IA</p>
        <div className="mt-3 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categories} dataKey="value" innerRadius={70} outerRadius={110} paddingAngle={2}>
                {categories.map((_, index) => (
                  <Cell key={categories[index].label} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#0f0c29', border: '1px solid rgba(255,255,255,0.08)' }}
                formatter={(value: number, _name, payload) => {
                  const slice = payload?.payload as CategorySlice;
                  return [`€${slice.amount.toLocaleString('fr-FR')} (${value}%)`, slice.label];
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 space-y-2">
          {categories.map((category, idx) => (
            <div key={category.label} className="flex items-center justify-between rounded-2xl bg-white/5 p-3 text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: pieColors[idx % pieColors.length] }} />
                <p>{category.label}</p>
              </div>
              <div className="text-right text-white/70">
                <p>€{category.amount.toLocaleString('fr-FR')}</p>
                <p className="text-xs text-emerald-300">{category.delta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-[32px] border border-white/10 bg-black/30 p-5">
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Historique 6 mois</p>
        <div className="mt-3 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history}>
              <XAxis dataKey="month" stroke="#7C3AED" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#0f0c29', border: '1px solid rgba(255,255,255,0.08)' }} formatter={(value: number) => [`€${value.toLocaleString('fr-FR')}`, 'Épargne']} />
              <Area type="monotone" dataKey="amount" stroke="#C084FC" fill="#A855F7" fillOpacity={0.25} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 text-sm text-white/60">Total dernières 6 périodes : €{total.toLocaleString('fr-FR')}</p>
      </div>
    </div>
  );
};

export default BudgetSplit;
