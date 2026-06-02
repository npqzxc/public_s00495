export interface OvertimeRecord {
  id: number;
  nurseId: number;
  shiftTemplateId?: number;
  overtimeHours: number;
  nightShiftCount: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  status: string;
  updatedAt: Date;
}

export interface CreateOvertimeRecordInput {
  nurseId: number;
  shiftTemplateId?: number;
  overtimeHours?: number;
  nightShiftCount?: number;
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
}

export interface UpdateOvertimeRecordInput {
  overtimeHours?: number;
  nightShiftCount?: number;
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
  status?: string;
}
