import cors from 'cors';
import express from 'express';
import { errorHandler } from './middlewares/error-handler';
import { healthRoutes } from './routes/health.routes';
import { userRoutes } from './routes/user.routes';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/health', healthRoutes);
  app.use('/users', userRoutes);

  app.use((_req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  app.use(errorHandler);

  return app;
}
