import { Component } from '@angular/core';
import { QueueFilterBarComponent } from './queue-filter-bar';
import { QueueSummaryComponent } from './queue-summary';
import {
  buildQueueSummary,
  ownerFilterLabels,
  ownerFilters,
  queueViewLabels,
  queueViews,
  starterTickets,
  SupportTicket,
  SupportTicketOwnerFilter,
  SupportTicketView,
} from './support-ticket.model';
import { TicketListComponent } from './ticket-list';

@Component({
  selector: 'app-root',
  imports: [QueueFilterBarComponent, QueueSummaryComponent, TicketListComponent],
  template: `
    <main class="exercise-shell">
      <header class="exercise-header">
        <p class="eyebrow">Angular Academy exercise starter</p>
        <h1>Support queue workbench</h1>
        <p class="intro">
          This starter already has presentational components, but the feature state still lives in
          the root component. Filters, persistence, selection, and summary logic are all competing
          for the same owner.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Your refactor target</h2>
          <ol>
            <li>Move feature state and persistence into a dedicated service.</li>
            <li>Choose a provider scope you can justify for this feature.</li>
            <li>Keep layout composition and direct event wiring visible in the root component.</li>
            <li>Do not change the visible feature set just to make the refactor easier.</li>
          </ol>
        </aside>

        <section class="workspace-panel" aria-label="Support queue workbench">
          <app-queue-filter-bar
            [currentView]="currentView"
            [currentOwner]="currentOwner"
            (viewChange)="setView($event)"
            (ownerChange)="setOwner($event)"
          />

          <div class="workspace-grid">
            <app-queue-summary [summary]="summary" [selectedTicket]="selectedTicket" />

            <app-ticket-list
              [tickets]="visibleTickets"
              [selectedTicketId]="selectedTicketId"
              (ticketSelect)="selectTicket($event)"
              (resolvedToggle)="toggleResolved($event)"
              (escalationToggle)="toggleEscalation($event)"
            />
          </div>
        </section>
      </section>
    </main>
  `,
})
export class App {
  private readonly storageKey = 'angular-academy-services-exercise';

  protected readonly views = queueViews;
  protected readonly viewLabels = queueViewLabels;
  protected readonly owners = ownerFilters;
  protected readonly ownerLabels = ownerFilterLabels;
  protected currentView: SupportTicketView = 'all';
  protected currentOwner: SupportTicketOwnerFilter = 'all';
  protected selectedTicketId = starterTickets[0]?.id ?? 0;
  protected tickets = starterTickets;

  constructor() {
    this.restoreState();
    this.syncSelection();
  }

  protected get visibleTickets(): SupportTicket[] {
    return this.tickets.filter((ticket) => {
      const matchesView =
        this.currentView === 'all'
          ? true
          : this.currentView === 'escalated'
            ? ticket.escalated
            : ticket.resolved;

      const matchesOwner = this.currentOwner === 'all' || ticket.owner === this.currentOwner;

      return matchesView && matchesOwner;
    });
  }

  protected get summary() {
    return buildQueueSummary(this.visibleTickets, this.currentOwner);
  }

  protected get selectedTicket(): SupportTicket | undefined {
    return this.visibleTickets.find((ticket) => ticket.id === this.selectedTicketId);
  }

  protected setView(view: SupportTicketView): void {
    this.currentView = view;
    this.syncSelection();
    this.persistState();
  }

  protected setOwner(owner: SupportTicketOwnerFilter): void {
    this.currentOwner = owner;
    this.syncSelection();
    this.persistState();
  }

  protected selectTicket(ticketId: number): void {
    this.selectedTicketId = ticketId;
    this.persistState();
  }

  protected toggleResolved(ticketId: number): void {
    this.tickets = this.tickets.map((ticket) =>
      ticket.id === ticketId
        ? {
            ...ticket,
            resolved: !ticket.resolved,
          }
        : ticket,
    );

    this.syncSelection();
    this.persistState();
  }

  protected toggleEscalation(ticketId: number): void {
    this.tickets = this.tickets.map((ticket) =>
      ticket.id === ticketId
        ? {
            ...ticket,
            escalated: !ticket.escalated,
          }
        : ticket,
    );

    this.syncSelection();
    this.persistState();
  }

  private syncSelection(): void {
    const currentSelectionVisible = this.visibleTickets.some((ticket) => ticket.id === this.selectedTicketId);

    if (!currentSelectionVisible) {
      this.selectedTicketId = this.visibleTickets[0]?.id ?? 0;
    }
  }

  private restoreState(): void {
    const rawState = localStorage.getItem(this.storageKey);

    if (!rawState) {
      return;
    }

    try {
      const parsed = JSON.parse(rawState) as {
        currentView?: SupportTicketView;
        currentOwner?: SupportTicketOwnerFilter;
        selectedTicketId?: number;
        tickets?: SupportTicket[];
      };

      this.currentView = parsed.currentView ?? this.currentView;
      this.currentOwner = parsed.currentOwner ?? this.currentOwner;
      this.selectedTicketId = parsed.selectedTicketId ?? this.selectedTicketId;
      this.tickets = parsed.tickets ?? this.tickets;
    } catch {
      localStorage.removeItem(this.storageKey);
    }
  }

  private persistState(): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify({
        currentView: this.currentView,
        currentOwner: this.currentOwner,
        selectedTicketId: this.selectedTicketId,
        tickets: this.tickets,
      }),
    );
  }
}
