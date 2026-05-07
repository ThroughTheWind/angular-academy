export type ChangeRequestType = 'maintenance' | 'launch' | 'incident';
export type DeliveryOwner = 'Platform' | 'Payments' | 'Support';
export type ApprovalChannel = 'change-board' | 'product-signoff' | 'support-lead';

export interface ChangeRequestDraft {
  requestName: string;
  requestType: ChangeRequestType;
  owner: DeliveryOwner;
  startDate: string;
  endDate: string;
  requiresApproval: boolean;
  approvalChannel: ApprovalChannel | '';
  incidentCommander: string;
  impactSummary: string;
  rollbackPlan: string;
}

export const requestTypes: ChangeRequestType[] = ['maintenance', 'launch', 'incident'];
export const owners: DeliveryOwner[] = ['Platform', 'Payments', 'Support'];
export const approvalChannels: ApprovalChannel[] = ['change-board', 'product-signoff', 'support-lead'];

export const requestTypeLabels: Record<ChangeRequestType, string> = {
  maintenance: 'Maintenance window',
  launch: 'Launch coordination',
  incident: 'Incident response',
};

export const ownerLabels: Record<DeliveryOwner, string> = {
  Platform: 'Platform',
  Payments: 'Payments',
  Support: 'Support',
};

export const approvalChannelLabels: Record<ApprovalChannel, string> = {
  'change-board': 'Change board',
  'product-signoff': 'Product sign-off',
  'support-lead': 'Support lead',
};

export const emptyChangeRequestDraft: ChangeRequestDraft = {
  requestName: 'Quarterly checkout maintenance',
  requestType: 'maintenance',
  owner: 'Platform',
  startDate: '2026-05-12',
  endDate: '2026-05-12',
  requiresApproval: true,
  approvalChannel: 'change-board',
  incidentCommander: '',
  impactSummary: 'The checkout service will enter a short read-only window while indexes are rebuilt.',
  rollbackPlan: 'Restore the previous database plan and reopen writes within the same maintenance window.',
};