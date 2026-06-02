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
  updatedAt: Date;
}

export interface CreateBedsideTaskInput {
  title: string;
  bedNumber: string;
  patientName: string;
  timeWindow: string;
  nurseId?: number;
  shiftTemplateId?: number;
}

export interface UpdateBedsideTaskInput {
  title?: string;
  bedNumber?: string;
  patientName?: string;
  timeWindow?: string;
  nurseId?: number;
  shiftTemplateId?: number;
  status?: string;
  exceptionReason?: string;
}
