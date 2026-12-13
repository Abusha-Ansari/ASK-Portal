import type { FastifyPluginAsync } from 'fastify';
import { checkDatabaseConnection } from '../db/pool.js';

export interface HealthResponse {
  status: 'ok' | 'degraded';
  timestamp: string;
  database: 'connected' | 'disconnected';
  uptimeSeconds: number;
}

export const healthRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get<{ Reply: HealthResponse }>('/api/health', async (_request, reply) => {
    const dbConnected = await checkDatabaseConnection();

    const response: HealthResponse = {
      status: dbConnected ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      database: dbConnected ? 'connected' : 'disconnected',
      uptimeSeconds: Math.floor(process.uptime()),
    };

    return reply.code(dbConnected ? 200 : 503).send(response);
  });
};
