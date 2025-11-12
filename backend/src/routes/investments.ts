import { Router } from 'express';
import { getPortfolioInsights, listInvestments } from '../controllers/investmentsController';

const router = Router();

router.get('/', listInvestments);
router.get('/insights', getPortfolioInsights);

export default router;
