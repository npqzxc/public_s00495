import { z } from 'zod';

export const createShiftTemplateSchema = z.object({
  code: z.string().min(1).max(50),
  name: z.string().min(1).max(100),
  shiftType: z.enum(['day', 'night', 'evening', 'holiday']),
  requiredNurses: z.number().int().min(1).default(1),
  startTime: z.string().min(1).max(10),
  endTime: z.string().min(1).max(10),
});

export const updateShiftTemplateSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  shiftType: z.enum(['day', 'night', 'evening', 'holiday']).optional(),
  requiredNurses: z.number().int().min(1).optional(),
  startTime: z.string().min(1).max(10).optional(),
  endTime: z.string().min(1).max(10).optional(),
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']).optional(),
});

export const transitionStatusSchema = z.object({
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']),
});
