export interface Nurse {
  id: number;
  employeeId: string;
  name: string;
  department: string;
  role: string;
  maxNightShiftsPerMonth: number;
  currentNightShiftCount: number;
  status: string;
  updatedAt: Date;
}

export interface CreateNurseInput {
  employeeId: string;
  name: string;
  department: string;
  role: string;
  maxNightShiftsPerMonth?: number;
}

export interface UpdateNurseInput {
  name?: string;
  department?: string;
  role?: string;
  maxNightShiftsPerMonth?: number;
  currentNightShiftCount?: number;
  status?: string;
}
