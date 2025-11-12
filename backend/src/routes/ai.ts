import { Router } from 'express';
import { z } from 'zod';
import { getFinanceScore, getForecast, handleBehavior, handleJournal } from '../controllers/aiController';
import validate from '../middleware/validate';

const router = Router();

const forecastSchema = z.object({
  history: z.array(z.number()).min(3),
  monthlyContribution: z.number().nonnegative(),
  horizonMonths: z.enum(['6', '12', '24']).transform(Number),
});

const behaviorSchema = z.object({
  planned: z.array(z.number()).min(1),
  actual: z.array(z.number()).min(1),
});

const journalSchema = z.object({
  mood: z.string().optional(),
  entry: z.string().min(10),
});

router.get('/score', getFinanceScore);
router.post('/forecast', validate(forecastSchema), getForecast);
router.post('/behavior', validate(behaviorSchema), handleBehavior);
router.post('/journal', validate(journalSchema), handleJournal);

export default router;
