import { ShiftTemplateRepository } from '../repositories/shiftTemplateRepository';
import { NurseRepository } from '../repositories/nurseRepository';
import { HandoverItemRepository } from '../repositories/handoverItemRepository';
import { BedsideTaskRepository } from '../repositories/bedsideTaskRepository';
import { GapRequestRepository } from '../repositories/gapRequestRepository';
import { OvertimeRecordRepository } from '../repositories/overtimeRecordRepository';
import { RiskAlertRepository } from '../repositories/riskAlertRepository';

export class ExportService {
  private shiftRepo = new ShiftTemplateRepository();
  private nurseRepo = new NurseRepository();
  private handoverRepo = new HandoverItemRepository();
  private taskRepo = new BedsideTaskRepository();
  private gapRepo = new GapRequestRepository();
  private overtimeRepo = new OvertimeRecordRepository();
  private alertRepo = new RiskAlertRepository();

  async exportToJson(): Promise<Record<string, unknown[]>> {
    const [shifts, nurses, handovers, tasks, gaps, overtime, alerts] = await Promise.all([
      this.shiftRepo.findAll(),
      this.nurseRepo.findAll(),
      this.handoverRepo.findAll(),
      this.taskRepo.findAll(),
      this.gapRepo.findAll(),
      this.overtimeRepo.findAll(),
      this.alertRepo.findAll(),
    ]);

    return {
      shiftTemplates: shifts,
      nurses,
      handoverItems: handovers,
      bedsideTasks: tasks,
      gapRequests: gaps,
      overtimeRecords: overtime,
      riskAlerts: alerts,
    };
  }

  async exportToCsv(entity: string): Promise<string> {
    let data: any[] = [];
    switch (entity) {
      case 'shift_templates':
        data = await this.shiftRepo.findAll();
        break;
      case 'nurses':
        data = await this.nurseRepo.findAll();
        break;
      case 'handover_items':
        data = await this.handoverRepo.findAll();
        break;
      case 'bedside_tasks':
        data = await this.taskRepo.findAll();
        break;
      case 'gap_requests':
        data = await this.gapRepo.findAll();
        break;
      case 'overtime_records':
        data = await this.overtimeRepo.findAll();
        break;
      case 'risk_alerts':
        data = await this.alertRepo.findAll();
        break;
      default:
        throw new Error('Unknown entity type');
    }

    if (data.length === 0) return '';

    const headers = Object.keys(data[0]);
    const rows = data.map(row => headers.map(h => {
      const val = (row as any)[h];
      if (val === null || val === undefined) return '';
      if (val instanceof Date) return val.toISOString();
      const str = String(val);
      if (str.includes(',') || str.includes('\n') || str.includes('"')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    }).join(','));

    return [headers.join(','), ...rows].join('\n');
  }
}
