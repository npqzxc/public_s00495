import { FastifyInstance } from 'fastify';
import { CalculationService } from '../../services/calculationService';

const service = new CalculationService();

export async function calculationRoutes(fastify: FastifyInstance) {
  fastify.get('/shift-coverage', async () => {
    return service.calculateShiftCoverage();
  });

  fastify.get('/handover-punctuality', async () => {
    return service.calculateHandoverPunctuality();
  });

  fastify.get('/overtime-balance', async () => {
    return service.calculateOvertimeBalance();
  });
}
