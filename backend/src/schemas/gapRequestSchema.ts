import { z } from 'zod';

export const createGapRequestSchema = z.object({
  name: z.string().min(1).max(200),
  shiftTemplateId: z.number().int().optional(),
  requestedNurseId: z.number().int().optional(),
  note: z.string().optional(),
});

export const updateGapRequestSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  shiftTemplateId: z.number().int().optional(),
  requestedNurseId: z.number().int().optional(),
  note: z.string().optional(),
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']).optional(),
});
