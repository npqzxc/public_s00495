import { RiskAlertRepository } from '../repositories/riskAlertRepository';
import { AuditLogRepository } from '../repositories/auditLogRepository';
import { RiskAlert, CreateRiskAlertInput, UpdateRiskAlertInput } from '../models/riskAlert';

export class RiskAlertService {
  private repo: RiskAlertRepository;
  private auditRepo: AuditLogRepository;

  constructor() {
    this.repo = new RiskAlertRepository();
    this.auditRepo = new AuditLogRepository();
  }

  async list(): Promise<RiskAlert[]> {
    return this.repo.findAll();
  }

  async get(id: number): Promise<RiskAlert | undefined> {
    return this.repo.findById(id);
  }

  async query(filters: { status?: string; alertType?: string }): Promise<RiskAlert[]> {
    return this.repo.findByFilters(filters);
  }

  async create(data: CreateRiskAlertInput): Promise<RiskAlert> {
    const item = await this.repo.create(data);
    await this.auditRepo.create({ entityType: 'risk_alert', entityId: item.id, action: 'create', newValue: JSON.stringify(item) });
    return item;
  }

  async update(id: number, data: UpdateRiskAlertInput): Promise<RiskAlert | undefined> {
    const old = await this.repo.findById(id);
    const item = await this.repo.update(id, data);
    if (item) {
      await this.auditRepo.create({ entityType: 'risk_alert', entityId: id, action: 'update', oldValue: JSON.stringify(old), newValue: JSON.stringify(item) });
    }
    return item;
  }

  async resolve(id: number): Promise<RiskAlert | undefined> {
    return this.update(id, { status: 'closed', resolvedAt: new Date() });
  }

  async remove(id: number): Promise<boolean> {
    const old = await this.repo.findById(id);
    const ok = await this.repo.delete(id);
    if (ok && old) {
      await this.auditRepo.create({ entityType: 'risk_alert', entityId: id, action: 'delete', oldValue: JSON.stringify(old) });
    }
    return ok;
  }
}
