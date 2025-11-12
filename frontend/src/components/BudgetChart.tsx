import { Bar, BarChart, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const palette = ['#C084FC', '#A855F7', '#7C3AED', '#5B21B6', '#4338CA'];

export interface AllocationSlice {
  name: string;
  value: number;
}

interface SavingsPoint {
  month: string;
  value: number;
}

interface ReturnPoint {
  asset: string;
  value: number;
}

interface Props {
  allocations: AllocationSlice[];
  savings: SavingsPoint[];
  returns: ReturnPoint[];
}

const BudgetChart = ({ allocations, savings, returns }: Props) => (
  <div className="grid gap-6 lg:grid-cols-3">
    <div className="rounded-2xl bg-black/20 p-4">
      <p className="mb-2 text-sm uppercase tracking-wider text-white/60">Budget split</p>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={allocations} innerRadius={50} dataKey="value">
            {allocations.map((_, index) => (
              <Cell key={`slice-${index}`} fill={palette[index % palette.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div className="rounded-2xl bg-black/20 p-4">
      <p className="mb-2 text-sm uppercase tracking-wider text-white/60">Savings trend</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={savings}>
          <XAxis dataKey="month" stroke="#8B5CF6" tickLine={false} axisLine={false} />
          <YAxis stroke="#8B5CF6" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ background: '#1E1B4B', border: 'none' }} />
          <Line type="monotone" dataKey="value" stroke="#F472B6" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
    <div className="rounded-2xl bg-black/20 p-4">
      <p className="mb-2 text-sm uppercase tracking-wider text-white/60">Return by asset</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={returns}>
          <XAxis dataKey="asset" stroke="#8B5CF6" tickLine={false} axisLine={false} />
          <YAxis stroke="#8B5CF6" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ background: '#1E1B4B', border: 'none' }} />
          <Bar dataKey="value" fill="#34D399" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default BudgetChart;
