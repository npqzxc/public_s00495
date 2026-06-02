import { ShiftTemplateRepository } from '../repositories/shiftTemplateRepository';
import { NurseRepository } from '../repositories/nurseRepository';
import { HandoverItemRepository } from '../repositories/handoverItemRepository';
import { BedsideTaskRepository } from '../repositories/bedsideTaskRepository';
import { GapRequestRepository } from '../repositories/gapRequestRepository';
import { OvertimeRecordRepository } from '../repositories/overtimeRecordRepository';
import { RiskAlertRepository } from '../repositories/riskAlertRepository';

export interface DashboardStats {
  totalShifts: number;
  activeNurses: number;
  pendingHandovers: number;
  exceptionTasks: number;
  openGaps: number;
  highRiskAlerts: number;
  overtimeRecords: number;
}

export interface TrendData {
  date: string;
  handoverConfirmed: number;
  taskCompleted: number;
  gapCreated: number;
}

export class StatisticsService {
  private shiftRepo = new ShiftTemplateRepository();
  private nurseRepo = new NurseRepository();
  private handoverRepo = new HandoverItemRepository();
  private taskRepo = new BedsideTaskRepository();
  private gapRepo = new GapRequestRepository();
  private overtimeRepo = new OvertimeRecordRepository();
  private alertRepo = new RiskAlertRepository();

  async getDashboardStats(): Promise<DashboardStats> {
    const [shifts, nurses, handovers, tasks, gaps, alerts, overtime] = await Promise.all([
      this.shiftRepo.findAll(),
      this.nurseRepo.findAll(),
      this.handoverRepo.findAll(),
      this.taskRepo.findAll(),
      this.gapRepo.findAll(),
      this.alertRepo.findAll(),
      this.overtimeRepo.findAll(),
    ]);

    return {
      totalShifts: shifts.length,
      activeNurses: nurses.filter(n => n.status === 'active').length,
      pendingHandovers: handovers.filter(h => h.status === 'pending').length,
      exceptionTasks: tasks.filter(t => t.status === 'exception').length,
      openGaps: gaps.filter(g => g.status === 'pending' || g.status === 'review').length,
      highRiskAlerts: alerts.filter(a => a.status === 'active').length,
      overtimeRecords: overtime.length,
    };
  }

  async getTrendData(): Promise<TrendData[]> {
    const handovers = await this.handoverRepo.findAll();
    const tasks = await this.taskRepo.findAll();
    const gaps = await this.gapRepo.findAll();

    const dateMap = new Map<string, { handoverConfirmed: number; taskCompleted: number; gapCreated: number }>();

    for (const h of handovers) {
      const d = h.updatedAt.toISOString().split('T')[0];
      if (!dateMap.has(d)) dateMap.set(d, { handoverConfirmed: 0, taskCompleted: 0, gapCreated: 0 });
      if (h.status === 'closed') dateMap.get(d)!.handoverConfirmed++;
    }
    for (const t of tasks) {
      const d = t.updatedAt.toISOString().split('T')[0];
      if (!dateMap.has(d)) dateMap.set(d, { handoverConfirmed: 0, taskCompleted: 0, gapCreated: 0 });
      if (t.status === 'closed') dateMap.get(d)!.taskCompleted++;
    }
    for (const g of gaps) {
      const d = g.updatedAt.toISOString().split('T')[0];
      if (!dateMap.has(d)) dateMap.set(d, { handoverConfirmed: 0, taskCompleted: 0, gapCreated: 0 });
      dateMap.get(d)!.gapCreated++;
    }

    return Array.from(dateMap.entries())
      .map(([date, vals]) => ({ date, ...vals }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }
}
