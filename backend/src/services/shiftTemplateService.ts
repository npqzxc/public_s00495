import { ShiftTemplateRepository } from '../repositories/shiftTemplateRepository';
import { AuditLogRepository } from '../repositories/auditLogRepository';
import { ShiftTemplate, CreateShiftTemplateInput, UpdateShiftTemplateInput } from '../models/shiftTemplate';

export class ShiftTemplateService {
  private repo: ShiftTemplateRepository;
  private auditRepo: AuditLogRepository;

  constructor() {
    this.repo = new ShiftTemplateRepository();
    this.auditRepo = new AuditLogRepository();
  }

  async list(): Promise<ShiftTemplate[]> {
    return this.repo.findAll();
  }

  async get(id: number): Promise<ShiftTemplate | undefined> {
    return this.repo.findById(id);
  }

  async create(data: CreateShiftTemplateInput): Promise<ShiftTemplate> {
    const item = await this.repo.create(data);
    await this.auditRepo.create({ entityType: 'shift_template', entityId: item.id, action: 'create', newValue: JSON.stringify(item) });
    return item;
  }

  async update(id: number, data: UpdateShiftTemplateInput): Promise<ShiftTemplate | undefined> {
    const old = await this.repo.findById(id);
    const item = await this.repo.update(id, data);
    if (item) {
      await this.auditRepo.create({ entityType: 'shift_template', entityId: id, action: 'update', oldValue: JSON.stringify(old), newValue: JSON.stringify(item) });
    }
    return item;
  }

  async transitionStatus(id: number, status: string): Promise<ShiftTemplate | undefined> {
    return this.update(id, { status });
  }

  async remove(id: number): Promise<boolean> {
    const old = await this.repo.findById(id);
    const ok = await this.repo.delete(id);
    if (ok && old) {
      await this.auditRepo.create({ entityType: 'shift_template', entityId: id, action: 'delete', oldValue: JSON.stringify(old) });
    }
    return ok;
  }
}
