import { Router } from 'express';
import { handleN8nWebhook } from '../controllers/webhooksController';

const router = Router();

router.post('/n8n', handleN8nWebhook);

export default router;
