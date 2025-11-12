import { FormEvent, useEffect, useState } from 'react';
import api from '../lib/api';
import Button from '../ui/button';
import Card from '../ui/card';

interface Goal {
  id: number;
  name: string;
  targetAmount: number;
  deadline?: string;
  suggestedMonthly?: number;
}

const GoalsPage = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [form, setForm] = useState({ name: '', targetAmount: 5000, deadline: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get<Goal[]>('/goals');
        setGoals(data);
      } catch (error) {
        console.error('Unable to load goals', error);
      }
    })();
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post<Goal>('/goals', form);
      setGoals((prev) => [data, ...prev]);
      setForm({ name: '', targetAmount: 5000, deadline: '' });
    } catch (error) {
      console.error('Goal creation failed', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title="Smart Goal" description="L'IA calcule le plan d'épargne optimal">
        <form className="space-y-4" onSubmit={submit}>
          <div>
            <label className="text-sm text-white/60">Nom</label>
            <input
              className="mt-1 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-2"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm text-white/60">Montant cible (€)</label>
            <input
              type="number"
              className="mt-1 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-2"
              value={form.targetAmount}
              onChange={(e) => setForm((prev) => ({ ...prev, targetAmount: Number(e.target.value) }))}
            />
          </div>
          <div>
            <label className="text-sm text-white/60">Deadline</label>
            <input
              type="date"
              className="mt-1 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-2"
              value={form.deadline}
              onChange={(e) => setForm((prev) => ({ ...prev, deadline: e.target.value }))}
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Calcul en cours...' : 'Créer le plan'}
          </Button>
        </form>
      </Card>
      <Card title="Objectifs" description="Vue consolidée + contributions">
        <div className="space-y-4">
          {(goals.length ? goals : sampleGoals).map((goal) => (
            <div key={goal.id || goal.name} className="rounded-2xl bg-white/5 p-4">
              <p className="text-lg font-semibold">{goal.name}</p>
              <p className="text-sm text-white/60">Cible €{goal.targetAmount.toLocaleString()}</p>
              {goal.suggestedMonthly && (
                <p className="text-sm text-primary">Plan: €{goal.suggestedMonthly.toLocaleString()} / mois</p>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

const sampleGoals: Goal[] = [
  { id: 1, name: 'Voyage Tokyo', targetAmount: 4000, suggestedMonthly: 500 },
  { id: 2, name: 'Acompte appart', targetAmount: 25000, suggestedMonthly: 830 },
];

export default GoalsPage;
