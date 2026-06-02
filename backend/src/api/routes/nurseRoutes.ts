import { FastifyInstance } from 'fastify';
import { NurseService } from '../../services/nurseService';
import { createNurseSchema, updateNurseSchema, batchImportNurseSchema, reviewNurseSchema } from '../../schemas/nurseSchema';

const service = new NurseService();

export async function nurseRoutes(fastify: FastifyInstance) {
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
    const data = createNurseSchema.parse(request.body);
    const item = await service.create(data);
    return reply.code(201).send(item);
  });

  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const data = updateNurseSchema.parse(request.body);
    const item = await service.update(Number(id), data);
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.post('/batch-import', async (request, reply) => {
    const data = batchImportNurseSchema.parse(request.body);
    const items = await service.batchImport(data);
    return reply.code(201).send(items);
  });

  fastify.post('/:id/review', async (request, reply) => {
    const { id } = request.params as { id: string };
    const { status } = reviewNurseSchema.parse(request.body);
    const item = await service.review(Number(id), status);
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
