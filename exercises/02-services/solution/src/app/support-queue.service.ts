import { computed, effect, Injectable, signal } from '@angular/core';
import {
  buildQueueSummary,
  starterTickets,
  SupportTicket,
  SupportTicketOwnerFilter,
  SupportTicketView,
} from './support-ticket.model';

interface SupportQueueState {
  currentView: SupportTicketView;
  currentOwner: SupportTicketOwnerFilter;
  selectedTicketId: number;
  tickets: SupportTicket[];
}

@Injectable()
export class SupportQueueStore {
  private readonly storageKey = 'angular-academy-services-exercise';
  private readonly state = signal<SupportQueueState>(this.restoreState());

  readonly currentView = computed(() => this.state().currentView);
  readonly currentOwner = computed(() => this.state().currentOwner);
  readonly selectedTicketId = computed(() => this.state().selectedTicketId);
  readonly visibleTickets = computed(() => this.filterTickets(this.state()));
  readonly summary = computed(() => buildQueueSummary(this.visibleTickets(), this.currentOwner()));
  readonly selectedTicket = computed(() =>
    this.visibleTickets().find((ticket) => ticket.id === this.selectedTicketId()),
  );

  constructor() {
    effect(() => {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state()));
    });
  }

  setView(view: SupportTicketView): void {
    this.state.update((state) => ({ ...state, currentView: view }));
    this.syncSelection();
  }

  setOwner(owner: SupportTicketOwnerFilter): void {
    this.state.update((state) => ({ ...state, currentOwner: owner }));
    this.syncSelection();
  }

  selectTicket(ticketId: number): void {
    this.state.update((state) => ({ ...state, selectedTicketId: ticketId }));
  }

  toggleResolved(ticketId: number): void {
    this.state.update((state) => ({
      ...state,
      tickets: state.tickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, resolved: !ticket.resolved } : ticket,
      ),
    }));

    this.syncSelection();
  }

  toggleEscalation(ticketId: number): void {
    this.state.update((state) => ({
      ...state,
      tickets: state.tickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, escalated: !ticket.escalated } : ticket,
      ),
    }));

    this.syncSelection();
  }

  private syncSelection(): void {
    this.state.update((state) => {
      const visibleTickets = this.filterTickets(state);
      const currentSelectionVisible = visibleTickets.some((ticket) => ticket.id === state.selectedTicketId);

      if (currentSelectionVisible) {
        return state;
      }

      return {
        ...state,
        selectedTicketId: visibleTickets[0]?.id ?? 0,
      };
    });
  }

  private filterTickets(state: SupportQueueState): SupportTicket[] {
    return state.tickets.filter((ticket) => {
      const matchesView =
        state.currentView === 'all'
          ? true
          : state.currentView === 'escalated'
            ? ticket.escalated
            : ticket.resolved;

      const matchesOwner = state.currentOwner === 'all' || ticket.owner === state.currentOwner;

      return matchesView && matchesOwner;
    });
  }

  private restoreState(): SupportQueueState {
    const fallbackState: SupportQueueState = {
      currentView: 'all',
      currentOwner: 'all',
      selectedTicketId: starterTickets[0]?.id ?? 0,
      tickets: starterTickets,
    };

    const rawState = localStorage.getItem(this.storageKey);

    if (!rawState) {
      return fallbackState;
    }

    try {
      const parsed = JSON.parse(rawState) as Partial<SupportQueueState>;

      return {
        currentView: parsed.currentView ?? fallbackState.currentView,
        currentOwner: parsed.currentOwner ?? fallbackState.currentOwner,
        selectedTicketId: parsed.selectedTicketId ?? fallbackState.selectedTicketId,
        tickets: parsed.tickets ?? fallbackState.tickets,
      };
    } catch {
      localStorage.removeItem(this.storageKey);
      return fallbackState;
    }
  }
}