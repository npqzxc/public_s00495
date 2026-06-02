import { FastifyInstance } from 'fastify';
import { HandoverItemService } from '../../services/handoverItemService';
import { createHandoverItemSchema, updateHandoverItemSchema, queryHandoverItemSchema } from '../../schemas/handoverItemSchema';

const service = new HandoverItemService();

export async function handoverItemRoutes(fastify: FastifyInstance) {
  fastify.get('/', async (request) => {
    const query = queryHandoverItemSchema.parse(request.query);
    return service.query(query);
  });

  fastify.get('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const item = await service.get(Number(id));
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.post('/', async (request, reply) => {
    const data = createHandoverItemSchema.parse(request.body);
    const item = await service.create(data);
    return reply.code(201).send(item);
  });

  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const data = updateHandoverItemSchema.parse(request.body);
    const item = await service.update(Number(id), data);
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.post('/:id/confirm', async (request, reply) => {
    const { id } = request.params as { id: string };
    const item = await service.confirm(Number(id));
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
