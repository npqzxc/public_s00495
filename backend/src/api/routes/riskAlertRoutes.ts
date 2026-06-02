import { FastifyInstance } from 'fastify';
import { RiskAlertService } from '../../services/riskAlertService';
import { createRiskAlertSchema, updateRiskAlertSchema } from '../../schemas/riskAlertSchema';

const service = new RiskAlertService();

export async function riskAlertRoutes(fastify: FastifyInstance) {
  fastify.get('/', async () => {
    return service.list();
  });

  fastify.get('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const item = await service.get(Number(id));
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.post('/', async (request, reply) => {
    const data = createRiskAlertSchema.parse(request.body);
    const item = await service.create(data);
    return reply.code(201).send(item);
  });

  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const data = updateRiskAlertSchema.parse(request.body);
    const item = await service.update(Number(id), data);
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.post('/:id/resolve', async (request, reply) => {
    const { id } = request.params as { id: string };
    const item = await service.resolve(Number(id));
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.delete('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const ok = await service.remove(Number(id));
    if (!ok) return reply.code(404).send({ error: 'Not found' });
    return { success: true };
  });
}
