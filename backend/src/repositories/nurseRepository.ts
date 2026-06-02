import { eq } from 'drizzle-orm';
import { db } from '../db';
import { nurses } from '../db/schema';
import { Nurse, CreateNurseInput, UpdateNurseInput } from '../models/nurse';

export class NurseRepository {
  async findAll(): Promise<Nurse[]> {
    return db.select().from(nurses) as Promise<Nurse[]>;
  }

  async findById(id: number): Promise<Nurse | undefined> {
    const results = await db.select().from(nurses).where(eq(nurses.id, id));
    return results[0] as Nurse | undefined;
  }

  async create(data: CreateNurseInput): Promise<Nurse> {
    const results = await db.insert(nurses).values(data).returning();
    return results[0] as Nurse;
  }

  async update(id: number, data: UpdateNurseInput): Promise<Nurse | undefined> {
    const results = await db.update(nurses).set({ ...data, updatedAt: new Date() }).where(eq(nurses.id, id)).returning();
    return results[0] as Nurse | undefined;
  }

  async delete(id: number): Promise<boolean> {
    const results = await db.delete(nurses).where(eq(nurses.id, id)).returning();
    return results.length > 0;
  }

  async batchCreate(dataArray: CreateNurseInput[]): Promise<Nurse[]> {
    const results = await db.insert(nurses).values(dataArray).returning();
    return results as Nurse[];
  }
}
