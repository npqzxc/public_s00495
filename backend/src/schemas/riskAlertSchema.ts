import { z } from 'zod';

export const createRiskAlertSchema = z.object({
  name: z.string().min(1).max(200),
  relatedBatchId: z.number().int().optional(),
  alertType: z.string().min(1).max(50),
  message: z.string().min(1),
});

export const updateRiskAlertSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  relatedBatchId: z.number().int().optional(),
  alertType: z.string().min(1).max(50).optional(),
  message: z.string().min(1).optional(),
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']).optional(),
});
