import { eq, and } from 'drizzle-orm';
import { db } from '../db';
import { overtimeRecords } from '../db/schema';
import { OvertimeRecord, CreateOvertimeRecordInput, UpdateOvertimeRecordInput } from '../models/overtimeRecord';

export class OvertimeRecordRepository {
  async findAll(): Promise<OvertimeRecord[]> {
    return db.select().from(overtimeRecords) as Promise<OvertimeRecord[]>;
  }

  async findById(id: number): Promise<OvertimeRecord | undefined> {
    const results = await db.select().from(overtimeRecords).where(eq(overtimeRecords.id, id));
    return results[0] as OvertimeRecord | undefined;
  }

  async findByNurseId(nurseId: number): Promise<OvertimeRecord[]> {
    return db.select().from(overtimeRecords).where(eq(overtimeRecords.nurseId, nurseId)) as Promise<OvertimeRecord[]>;
  }

  async create(data: CreateOvertimeRecordInput): Promise<OvertimeRecord> {
    const results = await db.insert(overtimeRecords).values(data).returning();
    return results[0] as OvertimeRecord;
  }

  async update(id: number, data: UpdateOvertimeRecordInput): Promise<OvertimeRecord | undefined> {
    const results = await db.update(overtimeRecords).set({ ...data, updatedAt: new Date() }).where(eq(overtimeRecords.id, id)).returning();
    return results[0] as OvertimeRecord | undefined;
  }

  async delete(id: number): Promise<boolean> {
    const results = await db.delete(overtimeRecords).where(eq(overtimeRecords.id, id)).returning();
    return results.length > 0;
  }
}
