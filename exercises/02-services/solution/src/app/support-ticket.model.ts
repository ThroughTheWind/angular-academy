export type SupportTicketView = 'all' | 'escalated' | 'resolved';
export type SupportTicketOwnerFilter = 'all' | 'Ari' | 'Dina' | 'Noel';

export interface SupportTicket {
  id: number;
  title: string;
  customer: string;
  summary: string;
  owner: Exclude<SupportTicketOwnerFilter, 'all'>;
  escalated: boolean;
  resolved: boolean;
  nextStep: string;
}

export interface QueueSummary {
  visibleCount: number;
  escalatedCount: number;
  resolvedCount: number;
  ownerFocusLabel: string;
}

export const queueViews: SupportTicketView[] = ['all', 'escalated', 'resolved'];
export const ownerFilters: SupportTicketOwnerFilter[] = ['all', 'Ari', 'Dina', 'Noel'];

export const queueViewLabels: Record<SupportTicketView, string> = {
  all: 'All tickets',
  escalated: 'Escalated',
  resolved: 'Resolved',
};

export const ownerFilterLabels: Record<SupportTicketOwnerFilter, string> = {
  all: 'Everyone',
  Ari: 'Ari',
  Dina: 'Dina',
  Noel: 'Noel',
};

export const starterTickets: SupportTicket[] = [
  {
    id: 101,
    title: 'Duplicate invoice triggered after retry',
    customer: 'Northwind Labs',
    summary: 'The billing screen retried after a timeout and created a second invoice draft.',
    owner: 'Ari',
    escalated: true,
    resolved: false,
    nextStep: 'Confirm whether the retry should be idempotent before the next release cut.',
  },
  {
    id: 102,
    title: 'Team cannot find the fulfillment handoff event',
    customer: 'Paper Kite',
    summary: 'The dashboard shows the order as packed, but the warehouse handoff is still missing.',
    owner: 'Dina',
    escalated: false,
    resolved: false,
    nextStep: 'Compare the event payload between staging and production queues.',
  },
  {
    id: 103,
    title: 'Resolved ticket still appears in the morning digest',
    customer: 'Atlas Dental',
    summary: 'Support marked the case done, but the follow-up summary still includes it as active.',
    owner: 'Noel',
    escalated: false,
    resolved: true,
    nextStep: 'Check whether the digest query excludes resolved records only after sync.',
  },
  {
    id: 104,
    title: 'Escalation note disappears after filter changes',
    customer: 'Bright Shelf',
    summary: 'Agents lose their place after changing owner filters and reopening the same case.',
    owner: 'Ari',
    escalated: true,
    resolved: false,
    nextStep: 'Preserve ticket selection when the chosen case is still visible after a filter change.',
  },
  {
    id: 105,
    title: 'Customer wants shipment issue reopened',
    customer: 'Elm Studio',
    summary: 'The request was marked done, but a replacement label is still pending from operations.',
    owner: 'Dina',
    escalated: false,
    resolved: true,
    nextStep: 'Clarify whether reopening should reset the owner or preserve the original queue.',
  },
];

export function buildQueueSummary(
  visibleTickets: SupportTicket[],
  ownerFilter: SupportTicketOwnerFilter,
): QueueSummary {
  return {
    visibleCount: visibleTickets.length,
    escalatedCount: visibleTickets.filter((ticket) => ticket.escalated).length,
    resolvedCount: visibleTickets.filter((ticket) => ticket.resolved).length,
    ownerFocusLabel: ownerFilterLabels[ownerFilter],
  };
}