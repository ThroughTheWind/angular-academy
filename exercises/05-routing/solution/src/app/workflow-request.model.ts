export interface WorkflowRequest {
  id: number;
  title: string;
  owner: 'Platform' | 'Payments' | 'Support';
  status: 'Needs review' | 'Scheduled' | 'Blocked';
  summary: string;
  nextStep: string;
}

export const starterRequests: WorkflowRequest[] = [
  {
    id: 401,
    title: 'Checkout maintenance window',
    owner: 'Platform',
    status: 'Scheduled',
    summary: 'The team needs a read-only checkout window while the payment indexes are rebuilt.',
    nextStep: 'Confirm the final window with support before the banner copy is published.',
  },
  {
    id: 402,
    title: 'Incident escalation follow-up',
    owner: 'Support',
    status: 'Blocked',
    summary: 'A high-priority escalation needs a cleaner ownership handoff and updated route notes.',
    nextStep: 'Assign the incident commander before the edit route is reopened.',
  },
  {
    id: 403,
    title: 'Payout launch checklist',
    owner: 'Payments',
    status: 'Needs review',
    summary: 'The launch plan is ready for final approval, but the navigation flow still feels fragmented.',
    nextStep: 'Review the route tree before stakeholders receive the publish links.',
  },
];