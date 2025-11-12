import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import budgetRouter from './routes/budget';
import investmentsRouter from './routes/investments';
import aiRouter from './routes/ai';
import goalsRouter from './routes/goals';
import webhooksRouter from './routes/webhooks';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/budget', budgetRouter);
app.use('/investments', investmentsRouter);
app.use('/finance', aiRouter);
app.use('/goals', goalsRouter);
app.use('/webhooks', webhooksRouter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'finansphere-backend' });
});

export default app;
