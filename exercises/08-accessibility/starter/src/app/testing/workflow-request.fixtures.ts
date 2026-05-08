import { WorkflowRequest } from '../workflow-request.model';

export const workflowRequestFixtures: WorkflowRequest[] = [
  {
    id: 101,
    title: 'Payments retry window',
    owner: 'Nadia Ross',
    environment: 'payments',
    summary: 'Expand the retry window before the nightly settlement run reaches the queue limit.',
    status: 'scheduled',
    risk: 'high',
    scheduledDate: '2026-05-17',
    requiresCoordinator: true,
    rollbackPlan: 'Restore the previous retry threshold and clear the queued settlement backlog.',
    updatedAt: '2026-05-05T09:30:00.000Z',
  },
  {
    id: 102,
    title: 'Customer receipt banner cleanup',
    owner: 'Ari Patel',
    environment: 'customer-app',
    summary: 'Remove the duplicate receipt banner copy that appears after invoice retries succeed.',
    status: 'review',
    risk: 'medium',
    scheduledDate: null,
    requiresCoordinator: false,
    rollbackPlan: '',
    updatedAt: '2026-05-03T14:15:00.000Z',
  },
];