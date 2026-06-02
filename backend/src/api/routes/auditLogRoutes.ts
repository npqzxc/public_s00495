import { FastifyInstance } from 'fastify';
import { AuditLogService } from '../../services/auditLogService';

const service = new AuditLogService();

export async function auditLogRoutes(fastify: FastifyInstance) {
  fastify.get('/', async () => {
    return service.list();
  });

  fastify.get('/:entityType/:entityId', async (request, reply) => {
    const { entityType, entityId } = request.params as { entityType: string; entityId: string };
    return service.getByEntity(entityType, Number(entityId));
  });
}
