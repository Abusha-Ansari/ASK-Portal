import Fastify from 'fastify';
import cors from '@fastify/cors';
import { env } from './config/env.js';
import { closeDatabasePool } from './db/pool.js';
import { healthRoutes } from './routes/health.js';

const app = Fastify({
  logger: true,
});

await app.register(cors, {
  origin: env.corsOrigins,
  credentials: true,
});

await app.register(healthRoutes);

app.get('/', async () => ({
  name: 'ASK API',
  status: 'running',
}));

const shutdown = async (signal: string) => {
  app.log.info(`Received ${signal}, shutting down...`);
  try {
    await app.close();
    await closeDatabasePool();
    process.exit(0);
  } catch (err) {
    app.log.error(err, 'Error during shutdown');
    process.exit(1);
  }
};

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));

try {
  await app.listen({ host: env.host, port: env.port });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
