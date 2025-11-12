import { Request, Response } from 'express';
import { FinanceScore } from '../models';
import { analyzeBehavior, analyzeEmotion, projectWealth } from '../utils/aiClient';
import { query } from '../utils/db';
import logger from '../utils/logger';

export const getFinanceScore = async (_req: Request, res: Response) => {
  try {
    const [latest] = await query<FinanceScore>(
      'SELECT month, savings_ratio as "savingsRatio", investment_consistency as "investmentConsistency", spend_stability as "spendStability", score FROM finance_scores ORDER BY created_at DESC LIMIT 1'
    );

    if (latest) {
      return res.json(latest);
    }
  } catch (error) {
    logger.error('Failed to read finance score, falling back to computed value', error as Error);
  }

  const fallback = {
    month: '2024-08',
    savingsRatio: 0.72,
    investmentConsistency: 0.65,
    spendStability: 0.58,
  };
  const score =
    fallback.savingsRatio * 0.4 + fallback.investmentConsistency * 0.3 + fallback.spendStability * 0.3;
  return res.json({ ...fallback, score: Number(score.toFixed(2)) });
};

export const getForecast = async (req: Request, res: Response) => {
  try {
    const data = await projectWealth(req.body);
    return res.json(data);
  } catch (error) {
    logger.error('Projection failed', error as Error);
    return res.status(500).json({ message: 'Projection unavailable' });
  }
};

export const handleBehavior = async (req: Request, res: Response) => {
  try {
    const data = await analyzeBehavior(req.body);
    return res.json(data);
  } catch (error) {
    logger.error('Behavior analysis failed', error as Error);
    return res.status(500).json({ message: 'Behavior analysis unavailable' });
  }
};

export const handleJournal = async (req: Request, res: Response) => {
  try {
    const emotionInsights = await analyzeEmotion(req.body);
    await query(
      'INSERT INTO journal_entries (mood, entry, sentiment) VALUES ($1, $2, $3)',
      [emotionInsights.mood, req.body.entry, emotionInsights.stressIndex]
    );
    return res.json(emotionInsights);
  } catch (error) {
    logger.error('Journal analysis failed', error as Error);
    return res.status(500).json({ message: 'Unable to save journal entry' });
  }
};
