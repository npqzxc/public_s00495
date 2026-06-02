import { eq, and, gte, lte } from 'drizzle-orm';
import { db } from '../db';
import { handoverItems } from '../db/schema';
import { HandoverItem, CreateHandoverItemInput, UpdateHandoverItemInput } from '../models/handoverItem';

export class HandoverItemRepository {
  async findAll(): Promise<HandoverItem[]> {
    return db.select().from(handoverItems) as Promise<HandoverItem[]>;
  }

  async findById(id: number): Promise<HandoverItem | undefined> {
    const results = await db.select().from(handoverItems).where(eq(handoverItems.id, id));
    return results[0] as HandoverItem | undefined;
  }

  async findByFilters(filters: { status?: string; riskLevel?: string; nurseId?: number }): Promise<HandoverItem[]> {
    let query = db.select().from(handoverItems) as any;
    const conditions = [];
    if (filters.status) conditions.push(eq(handoverItems.status, filters.status));
    if (filters.riskLevel) conditions.push(eq(handoverItems.riskLevel, filters.riskLevel));
    if (filters.nurseId) conditions.push(eq(handoverItems.responsibleNurseId, filters.nurseId));
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    return query as Promise<HandoverItem[]>;
  }

  async create(data: CreateHandoverItemInput): Promise<HandoverItem> {
    const results = await db.insert(handoverItems).values(data).returning();
    return results[0] as HandoverItem;
  }

  async update(id: number, data: UpdateHandoverItemInput): Promise<HandoverItem | undefined> {
    const results = await db.update(handoverItems).set({ ...data, updatedAt: new Date() }).where(eq(handoverItems.id, id)).returning();
    return results[0] as HandoverItem | undefined;
  }

  async delete(id: number): Promise<boolean> {
    const results = await db.delete(handoverItems).where(eq(handoverItems.id, id)).returning();
    return results.length > 0;
  }
}
