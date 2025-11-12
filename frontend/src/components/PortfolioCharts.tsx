import { Area, AreaChart, Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface HistoryPoint {
  month: string;
  value: number;
}

interface AssetBar {
  type: string;
  amount: number;
}

interface PortfolioChartsProps {
  history: HistoryPoint[];
  assetSplit: AssetBar[];
  projection: HistoryPoint[];
}

const colorMap: Record<string, string> = {
  ETF: '#A855F7',
  Actions: '#3B82F6',
  Crypto: '#22C55E',
};

const PortfolioCharts = ({ history, assetSplit, projection }: PortfolioChartsProps) => (
  <div className="grid gap-6 lg:grid-cols-3">
    <div className="rounded-[32px] border border-white/10 bg-black/30 p-6 lg:col-span-2">
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Évolution mensuelle</p>
      <div className="mt-2 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history}>
            <XAxis dataKey="month" stroke="#3B82F6" tickLine={false} axisLine={false} />
            <YAxis stroke="#3B82F6" tickLine={false} axisLine={false} tickFormatter={(value) => `€${value / 1000}k`} />
            <Tooltip contentStyle={{ background: '#0f0c29', border: '1px solid rgba(255,255,255,0.08)' }} formatter={(value: number) => [`€${value.toLocaleString('fr-FR')}`, 'Valeur']} />
            <Area type="monotone" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.25} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div className="rounded-[32px] border border-white/10 bg-black/30 p-6">
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Rendement par actif</p>
      <div className="mt-2 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={assetSplit}>
            <XAxis dataKey="type" stroke="#ffffff" tickLine={false} axisLine={false} />
            <YAxis stroke="#ffffff" tickLine={false} axisLine={false} tickFormatter={(value) => `€${value / 1000}k`} />
            <Tooltip contentStyle={{ background: '#0f0c29', border: '1px solid rgba(255,255,255,0.08)' }} formatter={(value: number) => [`€${value.toLocaleString('fr-FR')}`, 'Montant']} />
            <Bar dataKey="amount" radius={[12, 12, 0, 0]}>
              {assetSplit.map((entry) => (
                <Cell key={entry.type} fill={colorMap[entry.type] || '#fff'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ul className="mt-3 space-y-2 text-sm text-white/70">
        {assetSplit.map((asset) => (
          <li key={asset.type} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: colorMap[asset.type] || '#fff' }} />
              {asset.type}
            </span>
            <span>€{asset.amount.toLocaleString('fr-FR')}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="rounded-[32px] border border-white/10 bg-black/30 p-6 lg:col-span-3">
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Projection IA 12 mois</p>
      <div className="mt-3 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={projection}>
            <XAxis dataKey="month" stroke="#A855F7" tickLine={false} axisLine={false} />
            <YAxis stroke="#A855F7" tickLine={false} axisLine={false} tickFormatter={(value) => `€${value / 1000}k`} />
            <Tooltip contentStyle={{ background: '#0f0c29', border: '1px solid rgba(255,255,255,0.08)' }} formatter={(value: number) => [`€${value.toLocaleString('fr-FR')}`, 'Projection']} />
            <Area type="monotone" dataKey="value" stroke="#A855F7" fill="#A855F7" fillOpacity={0.2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default PortfolioCharts;
