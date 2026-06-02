import { AuditLogRepository } from '../repositories/auditLogRepository';
import { AuditLog } from '../models/auditLog';

export class AuditLogService {
  private repo: AuditLogRepository;

  constructor() {
    this.repo = new AuditLogRepository();
  }

  async list(): Promise<AuditLog[]> {
    return this.repo.findAll();
  }

  async getByEntity(entityType: string, entityId: number): Promise<AuditLog[]> {
    return this.repo.findByEntity(entityType, entityId);
  }
}
