import { eq } from 'drizzle-orm';
import { db } from '../db';
import { shiftTemplates } from '../db/schema';
import { ShiftTemplate, CreateShiftTemplateInput, UpdateShiftTemplateInput } from '../models/shiftTemplate';

export class ShiftTemplateRepository {
  async findAll(): Promise<ShiftTemplate[]> {
    return db.select().from(shiftTemplates) as Promise<ShiftTemplate[]>;
  }

  async findById(id: number): Promise<ShiftTemplate | undefined> {
    const results = await db.select().from(shiftTemplates).where(eq(shiftTemplates.id, id));
    return results[0] as ShiftTemplate | undefined;
  }

  async create(data: CreateShiftTemplateInput): Promise<ShiftTemplate> {
    const results = await db.insert(shiftTemplates).values(data).returning();
    return results[0] as ShiftTemplate;
  }

  async update(id: number, data: UpdateShiftTemplateInput): Promise<ShiftTemplate | undefined> {
    const results = await db.update(shiftTemplates).set({ ...data, updatedAt: new Date() }).where(eq(shiftTemplates.id, id)).returning();
    return results[0] as ShiftTemplate | undefined;
  }

  async delete(id: number): Promise<boolean> {
    const results = await db.delete(shiftTemplates).where(eq(shiftTemplates.id, id)).returning();
    return results.length > 0;
  }
}
