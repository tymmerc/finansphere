import { Request, Response } from 'express';
import { BudgetItem } from '../models';
import { allocateBudget } from '../utils/aiClient';
import { query } from '../utils/db';
import logger from '../utils/logger';

const fallbackBudgets: BudgetItem[] = [
  { category: 'Housing', allocated: 1200, actual: 1180, percentage: 35, status: 'complete' },
  { category: 'Food', allocated: 500, actual: 540, percentage: 15, status: 'in-progress' },
  { category: 'Investments', allocated: 700, actual: 700, percentage: 20, status: 'complete' },
];

export const listBudgets = async (_req: Request, res: Response) => {
  try {
    const rows = await query<BudgetItem>(
      'SELECT category, allocated, actual, percentage, status, notes FROM budgets ORDER BY created_at DESC LIMIT 50'
    );
    return res.json(rows);
  } catch (error) {
    logger.error('Unable to fetch budgets, returning fallback data', error as Error);
    return res.json(fallbackBudgets);
  }
};

export const allocateBudgetHandler = async (req: Request, res: Response) => {
  try {
    const aiResponse = await allocateBudget(req.body);
    return res.json(aiResponse);
  } catch (error) {
    logger.error('Budget allocation failed', error as Error);
    return res.status(500).json({ message: 'Allocation failed', error: (error as Error).message });
  }
};
