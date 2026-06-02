import { z } from 'zod';

export const createBedsideTaskSchema = z.object({
  title: z.string().min(1).max(200),
  bedNumber: z.string().min(1).max(20),
  patientName: z.string().min(1).max(100),
  timeWindow: z.string().min(1).max(50),
  nurseId: z.number().int().optional(),
  shiftTemplateId: z.number().int().optional(),
});

export const updateBedsideTaskSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  bedNumber: z.string().min(1).max(20).optional(),
  patientName: z.string().min(1).max(100).optional(),
  timeWindow: z.string().min(1).max(50).optional(),
  nurseId: z.number().int().optional(),
  shiftTemplateId: z.number().int().optional(),
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']).optional(),
  exceptionReason: z.string().optional(),
});

export const queryBedsideTaskSchema = z.object({
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']).optional(),
  nurseId: z.coerce.number().int().optional(),
  shiftTemplateId: z.coerce.number().int().optional(),
});
