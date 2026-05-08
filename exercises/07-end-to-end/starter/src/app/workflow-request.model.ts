export type WorkflowEnvironment = 'customer-app' | 'payments' | 'operations';
export type WorkflowRequestStatus = 'draft' | 'review' | 'scheduled' | 'released';
export type WorkflowRequestRisk = 'low' | 'medium' | 'high';

export interface WorkflowRequest {
  id: number;
  title: string;
  owner: string;
  environment: WorkflowEnvironment;
  summary: string;
  status: WorkflowRequestStatus;
  risk: WorkflowRequestRisk;
  scheduledDate: string | null;
  requiresCoordinator: boolean;
  rollbackPlan: string;
  updatedAt: string;
}

export interface WorkflowRequestDraft {
  title: string;
  owner: string;
  environment: WorkflowEnvironment;
  summary: string;
  status: WorkflowRequestStatus;
  risk: WorkflowRequestRisk;
  scheduledDate: string | null;
  requiresCoordinator: boolean;
  rollbackPlan: string;
}

export interface WorkflowSummary {
  total: number;
  scheduled: number;
  coordinatorOwned: number;
  highRisk: number;
}

export const environmentLabels: Record<WorkflowEnvironment, string> = {
  'customer-app': 'Customer app',
  payments: 'Payments',
  operations: 'Operations',
};

export const environmentOptions: WorkflowEnvironment[] = ['customer-app', 'payments', 'operations'];
export const statusOptions: WorkflowRequestStatus[] = ['draft', 'review', 'scheduled', 'released'];
export const riskOptions: WorkflowRequestRisk[] = ['low', 'medium', 'high'];