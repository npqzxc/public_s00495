export interface AuditLog {
  id: number;
  entityType: string;
  entityId: number;
  action: string;
  oldValue?: string;
  newValue?: string;
  createdAt: Date;
}

export interface CreateAuditLogInput {
  entityType: string;
  entityId: number;
  action: string;
  oldValue?: string;
  newValue?: string;
}
