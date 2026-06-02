import { eq, and } from 'drizzle-orm';
import { db } from '../db';
import { bedsideTasks } from '../db/schema';
import { BedsideTask, CreateBedsideTaskInput, UpdateBedsideTaskInput } from '../models/bedsideTask';

export class BedsideTaskRepository {
  async findAll(): Promise<BedsideTask[]> {
    return db.select().from(bedsideTasks) as Promise<BedsideTask[]>;
  }

  async findById(id: number): Promise<BedsideTask | undefined> {
    const results = await db.select().from(bedsideTasks).where(eq(bedsideTasks.id, id));
    return results[0] as BedsideTask | undefined;
  }

  async findByFilters(filters: { status?: string; nurseId?: number; shiftTemplateId?: number }): Promise<BedsideTask[]> {
    let query = db.select().from(bedsideTasks) as any;
    const conditions = [];
    if (filters.status) conditions.push(eq(bedsideTasks.status, filters.status));
    if (filters.nurseId) conditions.push(eq(bedsideTasks.nurseId, filters.nurseId));
    if (filters.shiftTemplateId) conditions.push(eq(bedsideTasks.shiftTemplateId, filters.shiftTemplateId));
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    return query as Promise<BedsideTask[]>;
  }

  async create(data: CreateBedsideTaskInput): Promise<BedsideTask> {
    const results = await db.insert(bedsideTasks).values(data).returning();
    return results[0] as BedsideTask;
  }

  async update(id: number, data: UpdateBedsideTaskInput): Promise<BedsideTask | undefined> {
    const results = await db.update(bedsideTasks).set({ ...data, updatedAt: new Date() }).where(eq(bedsideTasks.id, id)).returning();
    return results[0] as BedsideTask | undefined;
  }

  async delete(id: number): Promise<boolean> {
    const results = await db.delete(bedsideTasks).where(eq(bedsideTasks.id, id)).returning();
    return results.length > 0;
  }
}
