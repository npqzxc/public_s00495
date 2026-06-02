import fastify from 'fastify';
import cors from '@fastify/cors';
import { env } from './config/env';
import {
  shiftTemplateRoutes,
  nurseRoutes,
  handoverItemRoutes,
  bedsideTaskRoutes,
  gapRequestRoutes,
  overtimeRecordRoutes,
  riskAlertRoutes,
  auditLogRoutes,
  calculationRoutes,
  statisticsRoutes,
  exportRoutes,
  seedRoutes,
} from './api/routes';

const app = fastify({ logger: true });

app.register(cors, { origin: true });

app.register(shiftTemplateRoutes, { prefix: '/api/shift-templates' });
app.register(nurseRoutes, { prefix: '/api/nurses' });
app.register(handoverItemRoutes, { prefix: '/api/handover-items' });
app.register(bedsideTaskRoutes, { prefix: '/api/bedside-tasks' });
app.register(gapRequestRoutes, { prefix: '/api/gap-requests' });
app.register(overtimeRecordRoutes, { prefix: '/api/overtime-records' });
app.register(riskAlertRoutes, { prefix: '/api/risk-alerts' });
app.register(auditLogRoutes, { prefix: '/api/audit-logs' });
app.register(calculationRoutes, { prefix: '/api/calculate' });
app.register(statisticsRoutes, { prefix: '/api/statistics' });
app.register(exportRoutes, { prefix: '/api/export' });
app.register(seedRoutes, { prefix: '/api/seed' });

app.get('/health', async () => ({ status: 'ok' }));

const start = async () => {
  try {
    await app.listen({ port: Number(env.PORT), host: env.HOST });
    app.log.info(`Server listening on ${env.HOST}:${env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
