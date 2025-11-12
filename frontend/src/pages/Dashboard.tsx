import { useEffect, useState } from 'react';
import AIAllocatorForm from '../components/AIAllocatorForm';
import BudgetChart, { AllocationSlice } from '../components/BudgetChart';
import FinanceScoreGauge from '../components/FinanceScoreGauge';
import TradeRepublicCard from '../components/TradeRepublicCard';
import api from '../lib/api';
import Card from '../ui/card';

interface FinanceScoreResponse {
  month: string;
  savingsRatio: number;
  investmentConsistency: number;
  spendStability: number;
  score: number;
}

const defaultAllocations: AllocationSlice[] = [
  { name: 'Housing', value: 35 },
  { name: 'Investments', value: 25 },
  { name: 'Savings', value: 20 },
  { name: 'Fun', value: 10 },
  { name: 'Other', value: 10 },
];

const DashboardPage = () => {
  const [financeScore, setFinanceScore] = useState<FinanceScoreResponse | null>(null);
  const [allocations, setAllocations] = useState<AllocationSlice[]>(defaultAllocations);

  useEffect(() => {
    (async () => {
      try {
        const [{ data: scoreData }, { data: budgetData }] = await Promise.all([
          api.get<FinanceScoreResponse>('/finance/score'),
          api.get<any[]>('/budget'),
        ]);
        setFinanceScore(scoreData);
        setAllocations(
          budgetData.length
            ? budgetData.map((item) => ({ name: item.category, value: item.percentage || 0 }))
            : defaultAllocations
        );
      } catch (error) {
        console.error('Unable to bootstrap dashboard', error);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <FinanceScoreGauge
          score={financeScore?.score ?? 0.74}
          history={[0.62, 0.66, 0.71, 0.74]}
          profile={financeScore?.score && financeScore.score > 0.7 ? 'Equilibré' : 'À renforcer'}
        />
        <TradeRepublicCard connected lastSync="2h ago" />
      </div>
      <Card title="Budget Intelligence" description="Realtime view of allocation, épargne et rendement">
        <BudgetChart
          allocations={allocations}
          savings={[
            { month: 'Jan', value: 800 },
            { month: 'Feb', value: 950 },
            { month: 'Mar', value: 1100 },
            { month: 'Apr', value: 1300 },
          ]}
          returns={[
            { asset: 'ETF', value: 12 },
            { asset: 'Stocks', value: 8 },
            { asset: 'Crypto', value: 20 },
          ]}
        />
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="FinanAI Allocator" description="Laisse l'IA recalculer ton plan instantanément">
          <AIAllocatorForm />
        </Card>
        <Card title="IA Insights" description="Profil comportemental & tendances">
          <ul className="space-y-4 text-white/80">
            <li>
              <p className="text-xs uppercase tracking-wider text-white/50">Profil</p>
              <p className="text-xl font-semibold">Équilibré</p>
              <p className="text-sm text-white/60">Dérive moyenne 7 %, allocation recommandée 25 % investissement.</p>
            </li>
            <li>
              <p className="text-xs uppercase tracking-wider text-white/50">Projection 12 mois</p>
              <p className="text-xl font-semibold">+€8 400</p>
              <p className="text-sm text-white/60">Basée sur DCA mensuel €700 et tendance actuelle.</p>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
