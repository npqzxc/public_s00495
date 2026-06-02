import { describe, it, expect, beforeEach } from 'vitest';
import { ShiftTemplateRepository } from '../src/repositories/shiftTemplateRepository';
import { NurseRepository } from '../src/repositories/nurseRepository';
import { HandoverItemRepository } from '../src/repositories/handoverItemRepository';
import { BedsideTaskRepository } from '../src/repositories/bedsideTaskRepository';
import { GapRequestRepository } from '../src/repositories/gapRequestRepository';
import { OvertimeRecordRepository } from '../src/repositories/overtimeRecordRepository';
import { RiskAlertRepository } from '../src/repositories/riskAlertRepository';

describe('Repository Layer', () => {
  describe('ShiftTemplateRepository', () => {
    let repo: ShiftTemplateRepository;

    beforeEach(() => {
      repo = new ShiftTemplateRepository();
    });

    it('should find all shift templates', async () => {
      const results = await repo.findAll();
      expect(Array.isArray(results)).toBe(true);
    });

    it('should find shift template by id', async () => {
      const results = await repo.findAll();
      if (results.length > 0) {
        const found = await repo.findById(results[0].id);
        expect(found).not.toBeNull();
        expect(found?.id).toBe(results[0].id);
      }
    });

    it('should create a new shift template', async () => {
      const newTemplate = {
        code: `TEST-${Date.now()}`,
        name: '测试班次',
        shiftType: 'day' as const,
        requiredNurses: 2,
        startTime: '08:00',
        endTime: '16:00',
        status: 'active' as const,
      };
      
      const created = await repo.create(newTemplate);
      expect(created.id).toBeDefined();
      expect(created.code).toBe(newTemplate.code);
    });

    it('should update an existing shift template', async () => {
      const results = await repo.findAll();
      if (results.length > 0) {
        const updated = await repo.update(results[0].id, { name: '更新后的名称' });
        expect(updated?.name).toBe('更新后的名称');
      }
    });
  });

  describe('NurseRepository', () => {
    let repo: NurseRepository;

    beforeEach(() => {
      repo = new NurseRepository();
    });

    it('should find all nurses', async () => {
      const results = await repo.findAll();
      expect(Array.isArray(results)).toBe(true);
    });

    it('should find nurse by employee id', async () => {
      const results = await repo.findAll();
      if (results.length > 0) {
        const found = await repo.findByEmployeeId(results[0].employeeId);
        expect(found).not.toBeNull();
      }
    });

    it('should find active nurses', async () => {
      const results = await repo.findActive();
      results.forEach(nurse => {
        expect(nurse.status).toBe('active');
      });
    });

    it('should batch import nurses', async () => {
      const nurses = [
        {
          employeeId: `BATCH-${Date.now()}-1`,
          name: '批量导入护士1',
          department: '测试科室',
          role: '护士',
          maxNightShiftsPerMonth: 6,
          currentNightShiftCount: 0,
          status: 'active' as const,
        },
        {
          employeeId: `BATCH-${Date.now()}-2`,
          name: '批量导入护士2',
          department: '测试科室',
          role: '护士',
          maxNightShiftsPerMonth: 6,
          currentNightShiftCount: 0,
          status: 'active' as const,
        },
      ];
      
      const imported = await repo.batchImport(nurses);
      expect(imported.length).toBe(2);
    });
  });

  describe('HandoverItemRepository', () => {
    let repo: HandoverItemRepository;

    beforeEach(() => {
      repo = new HandoverItemRepository();
    });

    it('should find all handover items', async () => {
      const results = await repo.findAll();
      expect(Array.isArray(results)).toBe(true);
    });

    it('should find items by status', async () => {
      const pending = await repo.findByStatus('pending');
      pending.forEach(item => {
        expect(item.status).toBe('pending');
      });
    });

    it('should find items by risk level', async () => {
      const highRisk = await repo.findByRiskLevel('high');
      highRisk.forEach(item => {
        expect(item.riskLevel).toBe('high');
      });
    });

    it('should confirm handover item', async () => {
      const items = await repo.findByStatus('pending');
      if (items.length > 0) {
        const confirmed = await repo.confirm(items[0].id);
        expect(confirmed?.status).toBe('closed');
        expect(confirmed?.confirmedAt).toBeDefined();
      }
    });
  });

  describe('BedsideTaskRepository', () => {
    let repo: BedsideTaskRepository;

    beforeEach(() => {
      repo = new BedsideTaskRepository();
    });

    it('should find all bedside tasks', async () => {
      const results = await repo.findAll();
      expect(Array.isArray(results)).toBe(true);
    });

    it('should find exception tasks', async () => {
      const exceptions = await repo.findExceptions();
      exceptions.forEach(task => {
        expect(task.status).toBe('exception');
      });
    });

    it('should find overdue tasks', async () => {
      const overdue = await repo.findOverdue();
      overdue.forEach(task => {
        expect(task.status).toBe('overdue');
      });
    });
  });

  describe('GapRequestRepository', () => {
    let repo: GapRequestRepository;

    beforeEach(() => {
      repo = new GapRequestRepository();
    });

    it('should find all gap requests', async () => {
      const results = await repo.findAll();
      expect(Array.isArray(results)).toBe(true);
    });

    it('should find pending gaps', async () => {
      const pending = await repo.findPending();
      pending.forEach(gap => {
        expect(gap.status).toBe('pending');
      });
    });
  });

  describe('OvertimeRecordRepository', () => {
    let repo: OvertimeRecordRepository;

    beforeEach(() => {
      repo = new OvertimeRecordRepository();
    });

    it('should find all overtime records', async () => {
      const results = await repo.findAll();
      expect(Array.isArray(results)).toBe(true);
    });

    it('should find records by nurse id', async () => {
      const all = await repo.findAll();
      if (all.length > 0) {
        const byNurse = await repo.findByNurseId(all[0].nurseId);
        byNurse.forEach(record => {
          expect(record.nurseId).toBe(all[0].nurseId);
        });
      }
    });
  });

  describe('RiskAlertRepository', () => {
    let repo: RiskAlertRepository;

    beforeEach(() => {
      repo = new RiskAlertRepository();
    });

    it('should find all risk alerts', async () => {
      const results = await repo.findAll();
      expect(Array.isArray(results)).toBe(true);
    });

    it('should find active alerts', async () => {
      const active = await repo.findActive();
      active.forEach(alert => {
        expect(alert.status).toBe('active');
      });
    });

    it('should resolve alert', async () => {
      const active = await repo.findActive();
      if (active.length > 0) {
        const resolved = await repo.resolve(active[0].id);
        expect(resolved?.status).toBe('closed');
        expect(resolved?.resolvedAt).toBeDefined();
      }
    });
  });
});
