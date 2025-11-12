import { Request, Response } from 'express';
import { z } from 'zod';
import { Goal } from '../models';
import { query } from '../utils/db';
import logger from '../utils/logger';

export const goalSchema = z.object({
  name: z.string().min(3),
  targetAmount: z.number().positive(),
  deadline: z.string().optional(),
});

export const listGoals = async (_req: Request, res: Response) => {
  try {
    const rows = await query<Goal>(
      'SELECT id, name, target_amount as "targetAmount", deadline, suggested_monthly as "suggestedMonthly" FROM goals ORDER BY created_at DESC'
    );
    return res.json(rows);
  } catch (error) {
    logger.error('Unable to fetch goals', error as Error);
    return res.status(500).json({ message: 'Unable to fetch goals' });
  }
};

export const createGoal = async (req: Request, res: Response) => {
  try {
    const parsed = goalSchema.parse(req.body);
    const monthsRemaining = parsed.deadline
      ? Math.max(1, Math.ceil((new Date(parsed.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30)))
      : 12;
    const suggestedMonthly = Number((parsed.targetAmount / monthsRemaining).toFixed(2));
    await query(
      'INSERT INTO goals (name, target_amount, deadline, suggested_monthly) VALUES ($1, $2, $3, $4)',
      [parsed.name, parsed.targetAmount, parsed.deadline, suggestedMonthly]
    );
    const [goal] = await query<Goal>(
      'SELECT id, name, target_amount as "targetAmount", deadline, suggested_monthly as "suggestedMonthly" FROM goals WHERE name = $1 AND target_amount = $2 ORDER BY created_at DESC LIMIT 1',
      [parsed.name, parsed.targetAmount]
    );
    return res.status(201).json(goal ?? { ...parsed, suggestedMonthly });
  } catch (error) {
    logger.error('Failed to create goal', error as Error);
    return res.status(500).json({ message: 'Unable to create goal', error: (error as Error).message });
  }
};
