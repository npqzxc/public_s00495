import { OvertimeRecordRepository } from '../repositories/overtimeRecordRepository';
import { AuditLogRepository } from '../repositories/auditLogRepository';
import { OvertimeRecord, CreateOvertimeRecordInput, UpdateOvertimeRecordInput } from '../models/overtimeRecord';

export class OvertimeRecordService {
  private repo: OvertimeRecordRepository;
  private auditRepo: AuditLogRepository;

  constructor() {
    this.repo = new OvertimeRecordRepository();
    this.auditRepo = new AuditLogRepository();
  }

  async list(): Promise<OvertimeRecord[]> {
    return this.repo.findAll();
  }

  async get(id: number): Promise<OvertimeRecord | undefined> {
    return this.repo.findById(id);
  }

  async create(data: CreateOvertimeRecordInput): Promise<OvertimeRecord> {
    const item = await this.repo.create(data);
    await this.auditRepo.create({ entityType: 'overtime_record', entityId: item.id, action: 'create', newValue: JSON.stringify(item) });
    return item;
  }

  async update(id: number, data: UpdateOvertimeRecordInput): Promise<OvertimeRecord | undefined> {
    const old = await this.repo.findById(id);
    const item = await this.repo.update(id, data);
    if (item) {
      await this.auditRepo.create({ entityType: 'overtime_record', entityId: id, action: 'update', oldValue: JSON.stringify(old), newValue: JSON.stringify(item) });
    }
    return item;
  }

  async processConclusion(id: number, status: string, riskLevel?: string): Promise<OvertimeRecord | undefined> {
    const update: UpdateOvertimeRecordInput = { status };
    if (riskLevel) update.riskLevel = riskLevel as any;
    return this.update(id, update);
  }

  async remove(id: number): Promise<boolean> {
    const old = await this.repo.findById(id);
    const ok = await this.repo.delete(id);
    if (ok && old) {
      await this.auditRepo.create({ entityType: 'overtime_record', entityId: id, action: 'delete', oldValue: JSON.stringify(old) });
    }
    return ok;
  }
}
