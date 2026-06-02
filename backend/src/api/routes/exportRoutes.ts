import { FastifyInstance } from 'fastify';
import { ExportService } from '../../services/exportService';

const service = new ExportService();

export async function exportRoutes(fastify: FastifyInstance) {
  fastify.get('/json', async () => {
    return service.exportToJson();
  });

  fastify.get('/csv/:entity', async (request, reply) => {
    const { entity } = request.params as { entity: string };
    const csv = await service.exportToCsv(entity);
    reply.header('Content-Type', 'text/csv; charset=utf-8');
    reply.header('Content-Disposition', `attachment; filename="${entity}.csv"`);
    return csv;
  });
}
