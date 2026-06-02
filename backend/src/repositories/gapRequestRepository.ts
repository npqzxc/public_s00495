import { eq, and } from 'drizzle-orm';
import { db } from '../db';
import { gapRequests } from '../db/schema';
import { GapRequest, CreateGapRequestInput, UpdateGapRequestInput } from '../models/gapRequest';

export class GapRequestRepository {
  async findAll(): Promise<GapRequest[]> {
    return db.select().from(gapRequests) as Promise<GapRequest[]>;
  }

  async findById(id: number): Promise<GapRequest | undefined> {
    const results = await db.select().from(gapRequests).where(eq(gapRequests.id, id));
    return results[0] as GapRequest | undefined;
  }

  async findByFilters(filters: { status?: string; shiftTemplateId?: number }): Promise<GapRequest[]> {
    let query = db.select().from(gapRequests) as any;
    const conditions = [];
    if (filters.status) conditions.push(eq(gapRequests.status, filters.status));
    if (filters.shiftTemplateId) conditions.push(eq(gapRequests.shiftTemplateId, filters.shiftTemplateId));
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    return query as Promise<GapRequest[]>;
  }

  async create(data: CreateGapRequestInput): Promise<GapRequest> {
    const results = await db.insert(gapRequests).values(data).returning();
    return results[0] as GapRequest;
  }

  async update(id: number, data: UpdateGapRequestInput): Promise<GapRequest | undefined> {
    const results = await db.update(gapRequests).set({ ...data, updatedAt: new Date() }).where(eq(gapRequests.id, id)).returning();
    return results[0] as GapRequest | undefined;
  }

  async delete(id: number): Promise<boolean> {
    const results = await db.delete(gapRequests).where(eq(gapRequests.id, id)).returning();
    return results.length > 0;
  }
}
