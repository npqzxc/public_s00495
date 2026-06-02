export interface RiskAlert {
  id: number;
  name: string;
  relatedBatchId?: number;
  alertType: string;
  message: string;
  status: string;
  resolvedAt?: Date;
  updatedAt: Date;
}

export interface CreateRiskAlertInput {
  name: string;
  relatedBatchId?: number;
  alertType: string;
  message: string;
}

export interface UpdateRiskAlertInput {
  name?: string;
  relatedBatchId?: number;
  alertType?: string;
  message?: string;
  status?: string;
  resolvedAt?: Date;
}
