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

export interface SupportTicketApiItem {
  ticket_id: number;
  ticket_title: string;
  customer_name: string;
  assigned_owner: Exclude<SupportTicketOwnerFilter, 'all'>;
  needs_escalation: boolean;
  is_resolved: boolean;
  status_note: string;
  follow_up_note: string;
}

export interface SupportTicketApiResponse {
  items: SupportTicketApiItem[];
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