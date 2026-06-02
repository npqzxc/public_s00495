import { z } from 'zod';

export const createOvertimeRecordSchema = z.object({
  nurseId: z.number().int(),
  shiftTemplateId: z.number().int().optional(),
  overtimeHours: z.number().int().min(0).default(0),
  nightShiftCount: z.number().int().min(0).default(0),
  riskLevel: z.enum(['low', 'medium', 'high', 'critical']).default('low'),
});

export const updateOvertimeRecordSchema = z.object({
  overtimeHours: z.number().int().min(0).optional(),
  nightShiftCount: z.number().int().min(0).optional(),
  riskLevel: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']).optional(),
});

export const processConclusionSchema = z.object({
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']),
  riskLevel: z.enum(['low', 'medium', 'high', 'critical']).optional(),
});
