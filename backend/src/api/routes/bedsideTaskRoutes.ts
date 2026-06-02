import { FastifyInstance } from 'fastify';
import { BedsideTaskService } from '../../services/bedsideTaskService';
import { createBedsideTaskSchema, updateBedsideTaskSchema, queryBedsideTaskSchema } from '../../schemas/bedsideTaskSchema';

const service = new BedsideTaskService();

export async function bedsideTaskRoutes(fastify: FastifyInstance) {
  fastify.get('/', async (request) => {
    const query = queryBedsideTaskSchema.parse(request.query);
    return service.query(query);
  });

  fastify.get('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const item = await service.get(Number(id));
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.post('/', async (request, reply) => {
    const data = createBedsideTaskSchema.parse(request.body);
    const item = await service.create(data);
    return reply.code(201).send(item);
  });

  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const data = updateBedsideTaskSchema.parse(request.body);
    const item = await service.update(Number(id), data);
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.get('/aggregate/exceptions', async () => {
    return service.aggregateExceptions();
  });

  fastify.delete('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const ok = await service.remove(Number(id));
    if (!ok) return reply.code(404).send({ error: 'Not found' });
    return { success: true };
  });
}
