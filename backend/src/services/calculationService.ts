import { ShiftTemplateRepository } from '../repositories/shiftTemplateRepository';
import { NurseRepository } from '../repositories/nurseRepository';
import { HandoverItemRepository } from '../repositories/handoverItemRepository';
import { BedsideTaskRepository } from '../repositories/bedsideTaskRepository';
import { OvertimeRecordRepository } from '../repositories/overtimeRecordRepository';
import { GapRequestRepository } from '../repositories/gapRequestRepository';

export interface ShiftCoverageResult {
  shiftTemplateId: number;
  shiftName: string;
  requiredNurses: number;
  assignedNurses: number;
  coverageRate: number;
  hasGap: boolean;
  reason?: string;
}

export interface HandoverPunctualityResult {
  totalItems: number;
  confirmedItems: number;
  overdueItems: number;
  punctualityRate: number;
  riskItems: { id: number; title: string; riskLevel: string; reason: string }[];
}

export interface OvertimeBalanceResult {
  nurseId: number;
  nurseName: string;
  totalOvertimeHours: number;
  nightShiftCount: number;
  balanceScore: number;
  riskLevel: string;
  reason: string;
}

export class CalculationService {
  private shiftRepo = new ShiftTemplateRepository();
  private nurseRepo = new NurseRepository();
  private handoverRepo = new HandoverItemRepository();
  private taskRepo = new BedsideTaskRepository();
  private overtimeRepo = new OvertimeRecordRepository();
  private gapRepo = new GapRequestRepository();

  async calculateShiftCoverage(): Promise<ShiftCoverageResult[]> {
    const shifts = await this.shiftRepo.findAll();
    const nurses = await this.nurseRepo.findAll();
    const gaps = await this.gapRepo.findAll();

    const results: ShiftCoverageResult[] = [];
    for (const shift of shifts) {
      const assignedNurses = nurses.filter(n => n.status === 'active').length;
      const coverageRate = Math.min(100, Math.round((assignedNurses / shift.requiredNurses) * 100));
      const hasGap = assignedNurses < shift.requiredNurses;
      const gapCount = gaps.filter(g => g.shiftTemplateId === shift.id && g.status !== 'closed').length;

      results.push({
        shiftTemplateId: shift.id,
        shiftName: shift.name,
        requiredNurses: shift.requiredNurses,
        assignedNurses,
        coverageRate,
        hasGap: hasGap || gapCount > 0,
        reason: hasGap ? `关键岗位缺口：需要 ${shift.requiredNurses} 人，当前仅 ${assignedNurses} 人` : undefined,
      });
    }
    return results;
  }

  async calculateHandoverPunctuality(): Promise<HandoverPunctualityResult> {
    const items = await this.handoverRepo.findAll();
    const now = new Date();
    const totalItems = items.length;
    const confirmedItems = items.filter(i => i.status === 'closed').length;
    const overdueItems = items.filter(i => i.deadline && i.deadline < now && i.status !== 'closed').length;
    const punctualityRate = totalItems > 0 ? Math.round((confirmedItems / totalItems) * 100) : 100;

    const riskItems = items
      .filter(i => i.riskLevel === 'high' || i.riskLevel === 'critical' || (i.deadline && i.deadline < now && i.status !== 'closed'))
      .map(i => ({
        id: i.id,
        title: i.title,
        riskLevel: i.riskLevel,
        reason: i.deadline && i.deadline < now && i.status !== 'closed'
          ? '已超期未确认'
          : `风险等级为 ${i.riskLevel}，需优先处理`,
      }));

    return { totalItems, confirmedItems, overdueItems, punctualityRate, riskItems };
  }

  async calculateOvertimeBalance(): Promise<OvertimeBalanceResult[]> {
    const records = await this.overtimeRepo.findAll();
    const nurses = await this.nurseRepo.findAll();

    const results: OvertimeBalanceResult[] = [];
    for (const nurse of nurses) {
      const recs = records.filter(r => r.nurseId === nurse.id);
      const totalOvertimeHours = recs.reduce((sum, r) => sum + r.overtimeHours, 0);
      const nightShiftCount = recs.reduce((sum, r) => sum + r.nightShiftCount, 0);

      const balanceScore = Math.max(0, 100 - totalOvertimeHours * 2 - nightShiftCount * 5);
      let riskLevel = 'low';
      if (balanceScore < 30) riskLevel = 'critical';
      else if (balanceScore < 50) riskLevel = 'high';
      else if (balanceScore < 70) riskLevel = 'medium';

      const reason = `近30天加班 ${totalOvertimeHours} 小时，夜班 ${nightShiftCount} 次，均衡度评分 ${balanceScore}`;

      results.push({
        nurseId: nurse.id,
        nurseName: nurse.name,
        totalOvertimeHours,
        nightShiftCount,
        balanceScore,
        riskLevel,
        reason,
      });
    }

    return results.sort((a, b) => a.balanceScore - b.balanceScore);
  }
}
