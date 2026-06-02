import { GapRequestRepository } from '../repositories/gapRequestRepository';
import { AuditLogRepository } from '../repositories/auditLogRepository';
import { GapRequest, CreateGapRequestInput, UpdateGapRequestInput } from '../models/gapRequest';

export class GapRequestService {
  private repo: GapRequestRepository;
  private auditRepo: AuditLogRepository;

  constructor() {
    this.repo = new GapRequestRepository();
    this.auditRepo = new AuditLogRepository();
  }

  async list(): Promise<GapRequest[]> {
    return this.repo.findAll();
  }

  async get(id: number): Promise<GapRequest | undefined> {
    return this.repo.findById(id);
  }

  async query(filters: { status?: string; shiftTemplateId?: number }): Promise<GapRequest[]> {
    return this.repo.findByFilters(filters);
  }

  async create(data: CreateGapRequestInput): Promise<GapRequest> {
    const item = await this.repo.create(data);
    await this.auditRepo.create({ entityType: 'gap_request', entityId: item.id, action: 'create', newValue: JSON.stringify(item) });
    return item;
  }

  async update(id: number, data: UpdateGapRequestInput): Promise<GapRequest | undefined> {
    const old = await this.repo.findById(id);
    const item = await this.repo.update(id, data);
    if (item) {
      await this.auditRepo.create({ entityType: 'gap_request', entityId: id, action: 'update', oldValue: JSON.stringify(old), newValue: JSON.stringify(item) });
    }
    return item;
  }

  async history(): Promise<GapRequest[]> {
    return this.repo.findByFilters({});
  }

  async remove(id: number): Promise<boolean> {
    const old = await this.repo.findById(id);
    const ok = await this.repo.delete(id);
    if (ok && old) {
      await this.auditRepo.create({ entityType: 'gap_request', entityId: id, action: 'delete', oldValue: JSON.stringify(old) });
    }
    return ok;
  }
}
