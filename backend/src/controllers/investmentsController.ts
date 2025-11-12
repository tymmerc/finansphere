import { Request, Response } from 'express';
import { InvestmentPosition } from '../models';
import { query } from '../utils/db';
import logger from '../utils/logger';

const fallbackPositions: InvestmentPosition[] = [
  { ticker: 'MSFT', quantity: 5, avgPrice: 310, currentPrice: 428, sector: 'Technology' },
  { ticker: 'AIR', quantity: 12, avgPrice: 124, currentPrice: 141, sector: 'Aerospace' },
  { ticker: 'BTC', quantity: 0.3, avgPrice: 20_000, currentPrice: 63_000, sector: 'Crypto' },
];

export const listInvestments = async (_req: Request, res: Response) => {
  try {
    const rows = await query<InvestmentPosition>(
      'SELECT ticker, quantity, avg_price as "avgPrice", current_price as "currentPrice", sector FROM investments ORDER BY updated_at DESC'
    );
    return res.json(rows.length ? rows : fallbackPositions);
  } catch (error) {
    logger.error('Unable to fetch investments, returning fallback', error as Error);
    return res.json(fallbackPositions);
  }
};

export const getPortfolioInsights = async (_req: Request, res: Response) => {
  try {
    const rows = await query<InvestmentPosition>(
      'SELECT ticker, quantity, avg_price as "avgPrice", current_price as "currentPrice", sector FROM investments'
    );
    const positions = rows.length ? rows : fallbackPositions;
    const totalValue = positions.reduce((acc, pos) => acc + pos.quantity * pos.currentPrice, 0);
    const gains = positions.map((pos) => ({
      ticker: pos.ticker,
      pnl: pos.quantity * (pos.currentPrice - pos.avgPrice),
    }));
    const sectorDistribution = positions.reduce<Record<string, number>>((acc, pos) => {
      acc[pos.sector || 'Other'] = (acc[pos.sector || 'Other'] || 0) + pos.quantity * pos.currentPrice;
      return acc;
    }, {});
    return res.json({ totalValue, gains, sectorDistribution });
  } catch (error) {
    logger.error('Unable to compute portfolio insights', error as Error);
    return res.status(500).json({ message: 'Portfolio insights unavailable' });
  }
};
