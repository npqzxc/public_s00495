export interface GapRequest {
  id: number;
  name: string;
  shiftTemplateId?: number;
  requestedNurseId?: number;
  note?: string;
  status: string;
  updatedAt: Date;
}

export interface CreateGapRequestInput {
  name: string;
  shiftTemplateId?: number;
  requestedNurseId?: number;
  note?: string;
}

export interface UpdateGapRequestInput {
  name?: string;
  shiftTemplateId?: number;
  requestedNurseId?: number;
  note?: string;
  status?: string;
}
