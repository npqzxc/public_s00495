import { eq, desc } from 'drizzle-orm';
import { db } from '../db';
import { auditLogs } from '../db/schema';
import { AuditLog, CreateAuditLogInput } from '../models/auditLog';

export class AuditLogRepository {
  async findAll(): Promise<AuditLog[]> {
    return db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)) as Promise<AuditLog[]>;
  }

  async findByEntity(entityType: string, entityId: number): Promise<AuditLog[]> {
    return db.select().from(auditLogs).where(eq(auditLogs.entityType, entityType)).where(eq(auditLogs.entityId, entityId)).orderBy(desc(auditLogs.createdAt)) as Promise<AuditLog[]>;
  }

  async create(data: CreateAuditLogInput): Promise<AuditLog> {
    const results = await db.insert(auditLogs).values(data).returning();
    return results[0] as AuditLog;
  }
}
