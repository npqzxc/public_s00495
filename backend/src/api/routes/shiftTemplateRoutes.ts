import { FastifyInstance } from 'fastify';
import { ShiftTemplateService } from '../../services/shiftTemplateService';
import { createShiftTemplateSchema, updateShiftTemplateSchema, transitionStatusSchema } from '../../schemas/shiftTemplateSchema';

const service = new ShiftTemplateService();

export async function shiftTemplateRoutes(fastify: FastifyInstance) {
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
    const data = createShiftTemplateSchema.parse(request.body);
    const item = await service.create(data);
    return reply.code(201).send(item);
  });

  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const data = updateShiftTemplateSchema.parse(request.body);
    const item = await service.update(Number(id), data);
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.post('/:id/transition', async (request, reply) => {
    const { id } = request.params as { id: string };
    const { status } = transitionStatusSchema.parse(request.body);
    const item = await service.transitionStatus(Number(id), status);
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
