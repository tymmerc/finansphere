export interface BudgetItem {
  id?: number;
  category: string;
  allocated: number;
  actual?: number;
  percentage?: number;
  status?: 'pending' | 'in-progress' | 'complete';
  notes?: string;
}

export interface InvestmentPosition {
  id?: number;
  ticker: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  sector?: string;
}

export interface FinanceScore {
  id?: number;
  month: string;
  savingsRatio: number;
  investmentConsistency: number;
  spendStability: number;
  score: number;
}

export interface Goal {
  id?: number;
  name: string;
  targetAmount: number;
  deadline?: string;
  suggestedMonthly?: number;
}

export interface JournalEntry {
  id?: number;
  mood?: string;
  entry: string;
  sentiment?: number;
}

export type RiskProfile = 'conservative' | 'balanced' | 'aggressive';
