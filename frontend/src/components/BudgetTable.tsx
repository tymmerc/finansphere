import Badge from '../ui/badge';
import Progress from '../ui/progress';

export interface BudgetRow {
  category: string;
  allocated: number;
  actual: number;
  percentage: number;
  status: 'pending' | 'in-progress' | 'complete';
  notes?: string;
}

interface Props {
  rows: BudgetRow[];
}

const statusVariant = {
  complete: 'success',
  'in-progress': 'warning',
  pending: 'default',
} as const;

const BudgetTable = ({ rows }: Props) => (
  <div className="overflow-x-auto">
    <table className="w-full text-sm">
      <thead className="text-left text-white/60">
        <tr>
          <th className="pb-3 font-medium">Category</th>
          <th className="pb-3 font-medium">Allocated</th>
          <th className="pb-3 font-medium">Actual</th>
          <th className="pb-3 font-medium">Usage</th>
          <th className="pb-3 font-medium">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-white/5">
        {rows.map((row) => (
          <tr key={row.category} className="text-white/80">
            <td className="py-4">
              <p className="font-semibold">{row.category}</p>
              {row.notes && <p className="text-xs text-white/50">{row.notes}</p>}
            </td>
            <td className="py-4">€{row.allocated.toLocaleString()}</td>
            <td className="py-4">€{row.actual.toLocaleString()}</td>
            <td className="py-4">
              <div className="flex items-center gap-3">
                <Progress value={row.percentage} />
                <span>{row.percentage}%</span>
              </div>
            </td>
            <td className="py-4">
              <Badge variant={statusVariant[row.status]}>{row.status}</Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default BudgetTable;
