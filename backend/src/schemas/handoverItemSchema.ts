import { z } from 'zod';

export const createHandoverItemSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().optional(),
  responsibleNurseId: z.number().int().optional(),
  shiftTemplateId: z.number().int().optional(),
  riskLevel: z.enum(['low', 'medium', 'high', 'critical']).default('medium'),
  deadline: z.string().datetime().optional(),
});

export const updateHandoverItemSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().optional(),
  responsibleNurseId: z.number().int().optional(),
  shiftTemplateId: z.number().int().optional(),
  riskLevel: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  deadline: z.string().datetime().optional(),
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']).optional(),
});

export const queryHandoverItemSchema = z.object({
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']).optional(),
  riskLevel: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  nurseId: z.coerce.number().int().optional(),
});
