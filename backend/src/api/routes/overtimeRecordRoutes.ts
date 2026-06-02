import { FastifyInstance } from 'fastify';
import { OvertimeRecordService } from '../../services/overtimeRecordService';
import { createOvertimeRecordSchema, updateOvertimeRecordSchema, processConclusionSchema } from '../../schemas/overtimeRecordSchema';

const service = new OvertimeRecordService();

export async function overtimeRecordRoutes(fastify: FastifyInstance) {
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
    const data = createOvertimeRecordSchema.parse(request.body);
    const item = await service.create(data);
    return reply.code(201).send(item);
  });

  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const data = updateOvertimeRecordSchema.parse(request.body);
    const item = await service.update(Number(id), data);
    if (!item) return reply.code(404).send({ error: 'Not found' });
    return item;
  });

  fastify.post('/:id/conclusion', async (request, reply) => {
    const { id } = request.params as { id: string };
    const { status, riskLevel } = processConclusionSchema.parse(request.body);
    const item = await service.processConclusion(Number(id), status, riskLevel);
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
