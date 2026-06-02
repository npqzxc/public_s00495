import { NurseRepository } from '../repositories/nurseRepository';
import { AuditLogRepository } from '../repositories/auditLogRepository';
import { Nurse, CreateNurseInput, UpdateNurseInput } from '../models/nurse';

export class NurseService {
  private repo: NurseRepository;
  private auditRepo: AuditLogRepository;

  constructor() {
    this.repo = new NurseRepository();
    this.auditRepo = new AuditLogRepository();
  }

  async list(): Promise<Nurse[]> {
    return this.repo.findAll();
  }

  async get(id: number): Promise<Nurse | undefined> {
    return this.repo.findById(id);
  }

  async create(data: CreateNurseInput): Promise<Nurse> {
    const item = await this.repo.create(data);
    await this.auditRepo.create({ entityType: 'nurse', entityId: item.id, action: 'create', newValue: JSON.stringify(item) });
    return item;
  }

  async update(id: number, data: UpdateNurseInput): Promise<Nurse | undefined> {
    const old = await this.repo.findById(id);
    const item = await this.repo.update(id, data);
    if (item) {
      await this.auditRepo.create({ entityType: 'nurse', entityId: id, action: 'update', oldValue: JSON.stringify(old), newValue: JSON.stringify(item) });
    }
    return item;
  }

  async batchImport(items: CreateNurseInput[]): Promise<Nurse[]> {
    const created = await this.repo.batchCreate(items);
    for (const item of created) {
      await this.auditRepo.create({ entityType: 'nurse', entityId: item.id, action: 'batch_import', newValue: JSON.stringify(item) });
    }
    return created;
  }

  async review(id: number, status: string): Promise<Nurse | undefined> {
    return this.update(id, { status });
  }

  async remove(id: number): Promise<boolean> {
    const old = await this.repo.findById(id);
    const ok = await this.repo.delete(id);
    if (ok && old) {
      await this.auditRepo.create({ entityType: 'nurse', entityId: id, action: 'delete', oldValue: JSON.stringify(old) });
    }
    return ok;
  }
}
