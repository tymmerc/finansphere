import dotenv from 'dotenv';
import app from './app';
import logger from './utils/logger';
import { initDb } from './utils/db';

dotenv.config();

const port = Number(process.env.PORT || 4000);

(async () => {
  try {
    await initDb();
    app.listen(port, () => {
      logger.info(`FinanSphere backend listening on port ${port}`);
    });
  } catch (error) {
    logger.error('Unable to start FinanSphere backend', error as Error);
    process.exit(1);
  }
})();
