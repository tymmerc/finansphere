import { Area, AreaChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

interface Summary {
  title: string;
  value: string;
  delta: string;
}

interface HistoryPoint {
  month: string;
  savings: number;
}

interface CategoryAllocation {
  label: string;
  value: number;
}

interface BudgetOverviewCardProps {
  summaries: Summary[];
  history: HistoryPoint[];
  categories: CategoryAllocation[];
}

const pieColors = ['#C084FC', '#A855F7', '#7C3AED', '#5B21B6', '#F472B6', '#D946EF'];

const BudgetOverviewCard = ({ summaries, history, categories }: BudgetOverviewCardProps) => (
  <div className="rounded-[32px] border border-white/5 bg-gradient-to-br from-secondary/70 to-black/40 p-6 shadow-glow/30">
    <div className="grid gap-4 md:grid-cols-3">
      {summaries.map((summary) => (
        <div key={summary.title} className="rounded-2xl bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">{summary.title}</p>
          <p className="mt-2 text-2xl font-semibold text-white">{summary.value}</p>
          <p className="text-xs text-emerald-300">{summary.delta}</p>
        </div>
      ))}
    </div>

    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm uppercase tracking-widest text-white/60">Historique épargne</p>
          <span className="text-xs text-white/40">6 derniers mois</span>
        </div>
        <div className="mt-2 h-40 rounded-2xl bg-black/30 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history}>
              <XAxis dataKey="month" stroke="#7C3AED" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#1E1B4B', border: 'none' }} />
              <Area type="monotone" dataKey="savings" stroke="#C084FC" fill="#A855F7" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid gap-4">
        <div className="rounded-2xl bg-black/30 p-4">
          <p className="text-sm uppercase tracking-widest text-white/60">Répartition IA</p>
          <div className="mt-2 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categories} dataKey="value" innerRadius={50} outerRadius={90} paddingAngle={2}>
                  {categories.map((_, index) => (
                    <Cell key={`slice-${categories[index].label}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1E1B4B', border: 'none' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl bg-black/30 p-4">
          <p className="text-sm uppercase tracking-widest text-white/60">Enveloppes</p>
          <div className="mt-4 space-y-3">
            {categories.map((category) => (
              <div key={category.label} className="flex items-center gap-3">
                <div className="w-24 text-sm text-white/70">{category.label}</div>
                <div className="flex-1 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-budget" style={{ width: `${category.value}%` }} />
                </div>
                <span className="w-12 text-right text-sm text-white">{category.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default BudgetOverviewCard;
