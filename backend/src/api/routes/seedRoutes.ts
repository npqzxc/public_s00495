import { FastifyInstance } from 'fastify';
import { runSeed } from '../../seed/seed';

export async function seedRoutes(fastify: FastifyInstance) {
  fastify.post('/reset', async () => {
    await runSeed();
    return { success: true, message: 'Seed data reset completed' };
  });
}
