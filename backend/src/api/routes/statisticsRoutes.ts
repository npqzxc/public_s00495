import { FastifyInstance } from 'fastify';
import { StatisticsService } from '../../services/statisticsService';

const service = new StatisticsService();

export async function statisticsRoutes(fastify: FastifyInstance) {
  fastify.get('/dashboard', async () => {
    return service.getDashboardStats();
  });

  fastify.get('/trends', async () => {
    return service.getTrendData();
  });
}
