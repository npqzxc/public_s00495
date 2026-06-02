import { z } from 'zod';

export const createNurseSchema = z.object({
  employeeId: z.string().min(1).max(50),
  name: z.string().min(1).max(100),
  department: z.string().min(1).max(100),
  role: z.string().min(1).max(50),
  maxNightShiftsPerMonth: z.number().int().min(0).default(6),
});

export const updateNurseSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  department: z.string().min(1).max(100).optional(),
  role: z.string().min(1).max(50).optional(),
  maxNightShiftsPerMonth: z.number().int().min(0).optional(),
  currentNightShiftCount: z.number().int().min(0).optional(),
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']).optional(),
});

export const batchImportNurseSchema = z.array(createNurseSchema);

export const reviewNurseSchema = z.object({
  status: z.enum(['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']),
});
