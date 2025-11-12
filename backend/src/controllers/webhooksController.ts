import { Request, Response } from 'express';
import { isUniqueViolation, query } from '../utils/db';
import logger from '../utils/logger';

const secret = process.env.N8N_WEBHOOK_SECRET;

export const handleN8nWebhook = async (req: Request, res: Response) => {
  if (secret && req.headers['x-n8n-secret'] !== secret) {
    return res.status(401).json({ message: 'Invalid webhook signature' });
  }

  const { type, payload } = req.body;

  try {
    switch (type) {
      case 'trade-republic:update': {
        const items = payload.positions || [];
        await Promise.all(
          items.map(async (item: any) => {
            try {
              await query(
                `INSERT INTO investments (ticker, quantity, avg_price, current_price, sector)
                 VALUES ($1, $2, $3, $4, $5)`,
                [item.ticker, item.quantity, item.avgPrice, item.currentPrice, item.sector]
              );
            } catch (error) {
              if (isUniqueViolation(error)) {
                await query(
                  `UPDATE investments
                   SET quantity = $2,
                       avg_price = $3,
                       current_price = $4,
                       sector = $5,
                       updated_at = NOW()
                   WHERE ticker = $1`,
                  [item.ticker, item.quantity, item.avgPrice, item.currentPrice, item.sector]
                );
              } else {
                throw error;
              }
            }
          })
        );
        break;
      }
      case 'ai:allocation': {
        await query('INSERT INTO budgets (category, allocated, percentage, status) VALUES ($1, $2, $3, $4)', [
          payload.category,
          payload.allocated,
          payload.percentage,
          payload.status,
        ]);
        break;
      }
      case 'discord:weekly-digest':
        logger.info('Discord digest delivered');
        break;
      default:
        logger.warn(`Unhandled n8n webhook type: ${type}`);
    }
    return res.json({ ok: true });
  } catch (error) {
    logger.error('Failed to process webhook', error as Error);
    return res.status(500).json({ message: 'Webhook processing failed' });
  }
};
