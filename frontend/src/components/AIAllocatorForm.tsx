import { FormEvent, useState } from 'react';
import api from '../lib/api';
import Button from '../ui/button';

interface AllocationResult {
  allocations: { name: string; recommended: number; progressMonths: number }[];
  coverage: { income: number; discretionary: number; fixed: number; savingsRate: number };
}

const AIAllocatorForm = () => {
  const [income, setIncome] = useState(4500);
  const [housing, setHousing] = useState(1200);
  const [goals, setGoals] = useState([{ name: 'Travel Fund', targetAmount: 3000, priority: 'medium' as const }]);
  const [result, setResult] = useState<AllocationResult | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post<AllocationResult>('/budget/allocate', {
        income,
        expenses: [
          { category: 'Housing', actual: housing },
          { category: 'Lifestyle', actual: 800 },
        ],
        goals,
      });
      setResult(data);
    } catch (error) {
      console.error('Allocation failed', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-white/5 bg-black/30 p-6">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-sm text-white/60">Net income</label>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="mt-1 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-2"
          />
        </div>
        <div>
          <label className="text-sm text-white/60">Housing cost</label>
          <input
            type="number"
            value={housing}
            onChange={(e) => setHousing(Number(e.target.value))}
            className="mt-1 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-2"
          />
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Allocating...' : 'Allocate with FinanAI'}
        </Button>
      </form>
      {result && (
        <div className="mt-6 space-y-4">
          <div className="rounded-2xl bg-primary/10 p-4">
            <p className="text-sm uppercase tracking-wider text-primary">Coverage</p>
            <p className="text-2xl font-semibold">Savings rate {result.coverage.savingsRate * 100}%</p>
          </div>
          <div className="space-y-3">
            {result.allocations.map((allocation) => (
              <div key={allocation.name} className="flex items-center justify-between rounded-2xl bg-white/5 p-3">
                <div>
                  <p className="font-semibold">{allocation.name}</p>
                  <p className="text-xs text-white/60">Plan for {allocation.progressMonths} months</p>
                </div>
                <p className="text-lg font-semibold">€{allocation.recommended}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAllocatorForm;
