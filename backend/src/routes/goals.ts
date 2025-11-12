import { Router } from 'express';
import validate from '../middleware/validate';
import { createGoal, goalSchema, listGoals } from '../controllers/goalsController';

const router = Router();

router.get('/', listGoals);
router.post('/', validate(goalSchema), createGoal);

export default router;
