import { HandoverItemRepository } from '../repositories/handoverItemRepository';
import { AuditLogRepository } from '../repositories/auditLogRepository';
import { HandoverItem, CreateHandoverItemInput, UpdateHandoverItemInput } from '../models/handoverItem';

export class HandoverItemService {
  private repo: HandoverItemRepository;
  private auditRepo: AuditLogRepository;

  constructor() {
    this.repo = new HandoverItemRepository();
    this.auditRepo = new AuditLogRepository();
  }

  async list(): Promise<HandoverItem[]> {
    return this.repo.findAll();
  }

  async get(id: number): Promise<HandoverItem | undefined> {
    return this.repo.findById(id);
  }

  async query(filters: { status?: string; riskLevel?: string; nurseId?: number }): Promise<HandoverItem[]> {
    return this.repo.findByFilters(filters);
  }

  async create(data: CreateHandoverItemInput): Promise<HandoverItem> {
    const item = await this.repo.create(data);
    await this.auditRepo.create({ entityType: 'handover_item', entityId: item.id, action: 'create', newValue: JSON.stringify(item) });
    return item;
  }

  async update(id: number, data: UpdateHandoverItemInput): Promise<HandoverItem | undefined> {
    const old = await this.repo.findById(id);
    const item = await this.repo.update(id, data);
    if (item) {
      await this.auditRepo.create({ entityType: 'handover_item', entityId: id, action: 'update', oldValue: JSON.stringify(old), newValue: JSON.stringify(item) });
    }
    return item;
  }

  async confirm(id: number): Promise<HandoverItem | undefined> {
    return this.update(id, { status: 'closed', confirmedAt: new Date() });
  }

  async remove(id: number): Promise<boolean> {
    const old = await this.repo.findById(id);
    const ok = await this.repo.delete(id);
    if (ok && old) {
      await this.auditRepo.create({ entityType: 'handover_item', entityId: id, action: 'delete', oldValue: JSON.stringify(old) });
    }
    return ok;
  }
}
