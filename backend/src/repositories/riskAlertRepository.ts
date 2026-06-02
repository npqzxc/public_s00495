import { eq, and } from 'drizzle-orm';
import { db } from '../db';
import { riskAlerts } from '../db/schema';
import { RiskAlert, CreateRiskAlertInput, UpdateRiskAlertInput } from '../models/riskAlert';

export class RiskAlertRepository {
  async findAll(): Promise<RiskAlert[]> {
    return db.select().from(riskAlerts) as Promise<RiskAlert[]>;
  }

  async findById(id: number): Promise<RiskAlert | undefined> {
    const results = await db.select().from(riskAlerts).where(eq(riskAlerts.id, id));
    return results[0] as RiskAlert | undefined;
  }

  async findByFilters(filters: { status?: string; alertType?: string }): Promise<RiskAlert[]> {
    let query = db.select().from(riskAlerts) as any;
    const conditions = [];
    if (filters.status) conditions.push(eq(riskAlerts.status, filters.status));
    if (filters.alertType) conditions.push(eq(riskAlerts.alertType, filters.alertType));
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    return query as Promise<RiskAlert[]>;
  }

  async create(data: CreateRiskAlertInput): Promise<RiskAlert> {
    const results = await db.insert(riskAlerts).values(data).returning();
    return results[0] as RiskAlert;
  }

  async update(id: number, data: UpdateRiskAlertInput): Promise<RiskAlert | undefined> {
    const results = await db.update(riskAlerts).set({ ...data, updatedAt: new Date() }).where(eq(riskAlerts.id, id)).returning();
    return results[0] as RiskAlert | undefined;
  }

  async delete(id: number): Promise<boolean> {
    const results = await db.delete(riskAlerts).where(eq(riskAlerts.id, id)).returning();
    return results.length > 0;
  }
}
