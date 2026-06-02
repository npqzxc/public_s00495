import { BedsideTaskRepository } from '../repositories/bedsideTaskRepository';
import { AuditLogRepository } from '../repositories/auditLogRepository';
import { BedsideTask, CreateBedsideTaskInput, UpdateBedsideTaskInput } from '../models/bedsideTask';

export class BedsideTaskService {
  private repo: BedsideTaskRepository;
  private auditRepo: AuditLogRepository;

  constructor() {
    this.repo = new BedsideTaskRepository();
    this.auditRepo = new AuditLogRepository();
  }

  async list(): Promise<BedsideTask[]> {
    return this.repo.findAll();
  }

  async get(id: number): Promise<BedsideTask | undefined> {
    return this.repo.findById(id);
  }

  async query(filters: { status?: string; nurseId?: number; shiftTemplateId?: number }): Promise<BedsideTask[]> {
    return this.repo.findByFilters(filters);
  }

  async create(data: CreateBedsideTaskInput): Promise<BedsideTask> {
    const item = await this.repo.create(data);
    await this.auditRepo.create({ entityType: 'bedside_task', entityId: item.id, action: 'create', newValue: JSON.stringify(item) });
    return item;
  }

  async update(id: number, data: UpdateBedsideTaskInput): Promise<BedsideTask | undefined> {
    const old = await this.repo.findById(id);
    const item = await this.repo.update(id, data);
    if (item) {
      await this.auditRepo.create({ entityType: 'bedside_task', entityId: id, action: 'update', oldValue: JSON.stringify(old), newValue: JSON.stringify(item) });
    }
    return item;
  }

  async aggregateExceptions(): Promise<{ bedNumber: string; count: number; tasks: BedsideTask[] }[]> {
    const tasks = await this.repo.findByFilters({ status: 'exception' });
    const map = new Map<string, BedsideTask[]>();
    for (const t of tasks) {
      if (!map.has(t.bedNumber)) map.set(t.bedNumber, []);
      map.get(t.bedNumber)!.push(t);
    }
    return Array.from(map.entries()).map(([bedNumber, tasks]) => ({ bedNumber, count: tasks.length, tasks }));
  }

  async remove(id: number): Promise<boolean> {
    const old = await this.repo.findById(id);
    const ok = await this.repo.delete(id);
    if (ok && old) {
      await this.auditRepo.create({ entityType: 'bedside_task', entityId: id, action: 'delete', oldValue: JSON.stringify(old) });
    }
    return ok;
  }
}
