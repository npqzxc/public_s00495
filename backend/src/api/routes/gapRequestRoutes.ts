import { FastifyInstance } from 'fastify';
import { GapRequestService } from '../../services/gapRequestService';
import { createGapRequestSchema, updateGapRequestSchema } from '../../schemas/gapRequestSchema';

const service = new GapRequestService();

export async function gapRequestRoutes(fastify: FastifyInstance) {
  fastify.get('/', async () => {
    return service.list();
  });

  fastify.get('/history', async () => {
    return service.history();
  });

  fastify.get('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const item = await service.get(Number(id));
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.post('/', async (request, reply) => {
    const data = createGapRequestSchema.parse(request.body);
    const item = await service.create(data);
    return reply.code(201).send(item);
  });

  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const data = updateGapRequestSchema.parse(request.body);
    const item = await service.update(Number(id), data);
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
