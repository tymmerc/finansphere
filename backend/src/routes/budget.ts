import { Router } from 'express';
import { z } from 'zod';
import { allocateBudgetHandler, listBudgets } from '../controllers/budgetController';
import validate from '../middleware/validate';

const router = Router();

const allocationSchema = z.object({
  income: z.number().positive(),
  goals: z.array(
    z.object({
      name: z.string(),
      targetAmount: z.number().positive(),
      priority: z.enum(['low', 'medium', 'high']).default('medium'),
    })
  ),
  expenses: z.array(
    z.object({
      category: z.string(),
      actual: z.number().nonnegative(),
    })
  ),
});

router.get('/', listBudgets);
router.post('/allocate', validate(allocationSchema), allocateBudgetHandler);

export default router;
