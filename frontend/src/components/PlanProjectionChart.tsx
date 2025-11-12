import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface ProjectionPoint {
  month: string;
  value: number;
}

interface PlanProjectionChartProps {
  data: ProjectionPoint[];
  accent?: 'budget' | 'invest' | 'automation';
}

const colorMap = {
  budget: '#C084FC',
  invest: '#2563EB',
  automation: '#10B981',
};

const PlanProjectionChart = ({ data, accent = 'invest' }: PlanProjectionChartProps) => (
  <div className="rounded-[32px] border border-white/5 bg-black/30 p-6">
    <p className="text-sm uppercase tracking-[0.3em] text-white/60">Projection 12 mois</p>
    <div className="mt-2 h-48">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <XAxis dataKey="month" stroke="#8B5CF6" tickLine={false} axisLine={false} />
          <YAxis stroke="#8B5CF6" tickLine={false} axisLine={false} tickFormatter={(v) => `€${v / 1000}k`} />
          <Tooltip contentStyle={{ background: '#050114', border: 'none' }} formatter={(value: number) => [`€${value.toLocaleString()}`, 'Valeur']} />
          <Area type="monotone" dataKey="value" stroke={colorMap[accent]} fill={colorMap[accent]} fillOpacity={0.25} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
    <div className="mt-4 flex items-center justify-between text-sm text-white/70">
      <span>Point haut attendu</span>
      <span className="text-white font-semibold">€{Math.max(...data.map((item) => item.value)).toLocaleString('fr-FR')}</span>
    </div>
  </div>
);

export default PlanProjectionChart;
