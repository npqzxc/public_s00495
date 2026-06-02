export interface ShiftTemplate {
  id: number;
  code: string;
  name: string;
  shiftType: 'day' | 'night' | 'evening' | 'holiday';
  requiredNurses: number;
  startTime: string;
  endTime: string;
  status: string;
  updatedAt: string;
}

export interface Nurse {
  id: number;
  employeeId: string;
  name: string;
  department: string;
  role: string;
  maxNightShiftsPerMonth: number;
  currentNightShiftCount: number;
  status: string;
  updatedAt: string;
}

export interface HandoverItem {
  id: number;
  title: string;
  description?: string;
  responsibleNurseId?: number;
  shiftTemplateId?: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  deadline?: string;
  status: string;
  confirmedAt?: string;
  updatedAt: string;
}

export interface BedsideTask {
  id: number;
  title: string;
  bedNumber: string;
  patientName: string;
  timeWindow: string;
  nurseId?: number;
  shiftTemplateId?: number;
  status: string;
  exceptionReason?: string;
  updatedAt: string;
}

export interface GapRequest {
  id: number;
  name: string;
  shiftTemplateId?: number;
  requestedNurseId?: number;
  note?: string;
  status: string;
  updatedAt: string;
}

export interface OvertimeRecord {
  id: number;
  nurseId: number;
  shiftTemplateId?: number;
  overtimeHours: number;
  nightShiftCount: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  status: string;
  updatedAt: string;
}

export interface RiskAlert {
  id: number;
  name: string;
  relatedBatchId?: number;
  alertType: string;
  message: string;
  status: string;
  resolvedAt?: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalShifts: number;
  activeNurses: number;
  pendingHandovers: number;
  exceptionTasks: number;
  openGaps: number;
  highRiskAlerts: number;
  overtimeRecords: number;
}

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
