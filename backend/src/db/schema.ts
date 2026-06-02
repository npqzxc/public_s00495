import { pgTable, serial, varchar, timestamp, integer, text, boolean, pgEnum } from 'drizzle-orm/pg-core';

export const statusEnum = pgEnum('status', ['active', 'inactive', 'pending', 'exception', 'overdue', 'closed', 'review']);
export const riskLevelEnum = pgEnum('risk_level', ['low', 'medium', 'high', 'critical']);
export const shiftTypeEnum = pgEnum('shift_type', ['day', 'night', 'evening', 'holiday']);

export const shiftTemplates = pgTable('shift_templates', {
  id: serial('id').primaryKey(),
  code: varchar('code', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  shiftType: shiftTypeEnum('shift_type').notNull(),
  requiredNurses: integer('required_nurses').notNull().default(1),
  startTime: varchar('start_time', { length: 10 }).notNull(),
  endTime: varchar('end_time', { length: 10 }).notNull(),
  status: statusEnum('status').notNull().default('active'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const nurses = pgTable('nurses', {
  id: serial('id').primaryKey(),
  employeeId: varchar('employee_id', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  department: varchar('department', { length: 100 }).notNull(),
  role: varchar('role', { length: 50 }).notNull(),
  maxNightShiftsPerMonth: integer('max_night_shifts_per_month').notNull().default(6),
  currentNightShiftCount: integer('current_night_shift_count').notNull().default(0),
  status: statusEnum('status').notNull().default('active'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const handoverItems = pgTable('handover_items', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description'),
  responsibleNurseId: integer('responsible_nurse_id').references(() => nurses.id),
  shiftTemplateId: integer('shift_template_id').references(() => shiftTemplates.id),
  riskLevel: riskLevelEnum('risk_level').notNull().default('medium'),
  deadline: timestamp('deadline'),
  status: statusEnum('status').notNull().default('pending'),
  confirmedAt: timestamp('confirmed_at'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const bedsideTasks = pgTable('bedside_tasks', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 200 }).notNull(),
  bedNumber: varchar('bed_number', { length: 20 }).notNull(),
  patientName: varchar('patient_name', { length: 100 }).notNull(),
  timeWindow: varchar('time_window', { length: 50 }).notNull(),
  nurseId: integer('nurse_id').references(() => nurses.id),
  shiftTemplateId: integer('shift_template_id').references(() => shiftTemplates.id),
  status: statusEnum('status').notNull().default('pending'),
  exceptionReason: text('exception_reason'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const gapRequests = pgTable('gap_requests', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 200 }).notNull(),
  shiftTemplateId: integer('shift_template_id').references(() => shiftTemplates.id),
  requestedNurseId: integer('requested_nurse_id').references(() => nurses.id),
  note: text('note'),
  status: statusEnum('status').notNull().default('pending'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const overtimeRecords = pgTable('overtime_records', {
  id: serial('id').primaryKey(),
  nurseId: integer('nurse_id').references(() => nurses.id).notNull(),
  shiftTemplateId: integer('shift_template_id').references(() => shiftTemplates.id),
  overtimeHours: integer('overtime_hours').notNull().default(0),
  nightShiftCount: integer('night_shift_count').notNull().default(0),
  riskLevel: riskLevelEnum('risk_level').notNull().default('low'),
  status: statusEnum('status').notNull().default('active'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const riskAlerts = pgTable('risk_alerts', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 200 }).notNull(),
  relatedBatchId: integer('related_batch_id'),
  alertType: varchar('alert_type', { length: 50 }).notNull(),
  message: text('message').notNull(),
  status: statusEnum('status').notNull().default('active'),
  resolvedAt: timestamp('resolved_at'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  entityType: varchar('entity_type', { length: 50 }).notNull(),
  entityId: integer('entity_id').notNull(),
  action: varchar('action', { length: 50 }).notNull(),
  oldValue: text('old_value'),
  newValue: text('new_value'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
