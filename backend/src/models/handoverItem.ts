export interface HandoverItem {
  id: number;
  title: string;
  description?: string;
  responsibleNurseId?: number;
  shiftTemplateId?: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  deadline?: Date;
  status: string;
  confirmedAt?: Date;
  updatedAt: Date;
}

export interface CreateHandoverItemInput {
  title: string;
  description?: string;
  responsibleNurseId?: number;
  shiftTemplateId?: number;
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
  deadline?: Date;
}

export interface UpdateHandoverItemInput {
  title?: string;
  description?: string;
  responsibleNurseId?: number;
  shiftTemplateId?: number;
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
  deadline?: Date;
  status?: string;
  confirmedAt?: Date;
}
