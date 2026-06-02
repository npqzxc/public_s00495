export interface ShiftTemplate {
  id: number;
  code: string;
  name: string;
  shiftType: 'day' | 'night' | 'evening' | 'holiday';
  requiredNurses: number;
  startTime: string;
  endTime: string;
  status: string;
  updatedAt: Date;
}

export interface CreateShiftTemplateInput {
  code: string;
  name: string;
  shiftType: 'day' | 'night' | 'evening' | 'holiday';
  requiredNurses: number;
  startTime: string;
  endTime: string;
}

export interface UpdateShiftTemplateInput {
  name?: string;
  shiftType?: 'day' | 'night' | 'evening' | 'holiday';
  requiredNurses?: number;
  startTime?: string;
  endTime?: string;
  status?: string;
}
