export interface ShiftTemplate {
  id: number;
  code: string;
  name: string;
  shiftType: 'day' | 'night' | 'evening' | 'holiday';
  requiredNurses: number;
  startTime: string;
  endTime: string;
  status: 'active' | 'inactive' | 'pending' | 'exception' | 'overdue' | 'closed' | 'review';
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
  status: 'active' | 'inactive' | 'pending' | 'exception' | 'overdue' | 'closed' | 'review';
  updatedAt: string;
}

export interface HandoverItem {
  id: number;
  title: string;
  description: string | null;
  responsibleNurseId: number | null;
  shiftTemplateId: number | null;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  deadline: string | null;
  status: 'active' | 'inactive' | 'pending' | 'exception' | 'overdue' | 'closed' | 'review';
  confirmedAt: string | null;
  updatedAt: string;
}

export interface BedsideTask {
  id: number;
  title: string;
  bedNumber: string;
  patientName: string;
  timeWindow: string;
  nurseId: number | null;
  shiftTemplateId: number | null;
  status: 'active' | 'inactive' | 'pending' | 'exception' | 'overdue' | 'closed' | 'review';
  exceptionReason: string | null;
  updatedAt: string;
}

export interface GapRequest {
  id: number;
  name: string;
  shiftTemplateId: number | null;
  requestedNurseId: number | null;
  note: string | null;
  status: 'active' | 'inactive' | 'pending' | 'exception' | 'overdue' | 'closed' | 'review';
  updatedAt: string;
}

export interface OvertimeRecord {
  id: number;
  nurseId: number;
  shiftTemplateId: number | null;
  overtimeHours: number;
  nightShiftCount: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'inactive' | 'pending' | 'exception' | 'overdue' | 'closed' | 'review';
  updatedAt: string;
}

export interface RiskAlert {
  id: number;
  name: string;
  relatedBatchId: number | null;
  alertType: string;
  message: string;
  status: 'active' | 'inactive' | 'pending' | 'exception' | 'overdue' | 'closed' | 'review';
  resolvedAt: string | null;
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

export interface OvertimeBalanceResult {
  nurseId: number;
  nurseName: string;
  totalOvertimeHours: number;
  nightShiftCount: number;
  balanceScore: number;
  riskLevel: string;
  reason: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export type StatusType = 'active' | 'inactive' | 'pending' | 'exception' | 'overdue' | 'closed' | 'review';
export type RiskLevelType = 'low' | 'medium' | 'high' | 'critical';
export type ShiftTypeType = 'day' | 'night' | 'evening' | 'holiday';
