import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { QueueFilterBarComponent } from './queue-filter-bar';
import { QueueSummaryComponent } from './queue-summary';
import {
  buildQueueSummary,
  ownerFilters,
  queueViews,
  SupportTicketApiResponse,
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
          This starter already has a readable component tree, but the root component still owns the
          transport call, API mapping, and load/error states. The screen works, but the data-access
          boundary is missing.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Your refactor target</h2>
          <ol>
            <li>Move the HTTP request and response mapping into a data-access service.</li>
            <li>Keep loading, error, and empty-state presentation decisions in the component.</li>
            <li>Preserve the same child-component contract.</li>
            <li>Do not let raw API field names spread through the UI layer.</li>
          </ol>
        </aside>

        <section class="workspace-panel" aria-label="Support queue workbench">
          <app-queue-filter-bar
            [currentView]="currentView"
            [currentOwner]="currentOwner"
            (viewChange)="setView($event)"
            (ownerChange)="setOwner($event)"
          />

          @if (isLoading) {
            <article class="task-empty">Loading the support queue from the API response...</article>
          } @else if (errorMessage) {
            <article class="task-empty">
              <h2>Queue unavailable</h2>
              <p>{{ errorMessage }}</p>
              <button type="button" class="task-action" (click)="loadTickets()">Retry</button>
            </article>
          } @else {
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
          }
        </section>
      </section>
    </main>
  `,
})
export class App {
  private readonly http = inject(HttpClient);

  protected readonly views = queueViews;
  protected readonly owners = ownerFilters;
  protected currentView: SupportTicketView = 'all';
  protected currentOwner: SupportTicketOwnerFilter = 'all';
  protected selectedTicketId = 0;
  protected tickets: SupportTicket[] = [];
  protected isLoading = true;
  protected errorMessage = '';

  constructor() {
    this.loadTickets();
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

  protected loadTickets(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.http.get<SupportTicketApiResponse>('support-queue-response.json').subscribe({
      next: (response) => {
        this.tickets = response.items.map((item) => ({
          id: item.ticket_id,
          title: item.ticket_title,
          customer: item.customer_name,
          owner: item.assigned_owner,
          escalated: item.needs_escalation,
          resolved: item.is_resolved,
          summary: item.status_note,
          nextStep: item.follow_up_note,
        }));
        this.isLoading = false;
        this.syncSelection();
      },
      error: () => {
        this.errorMessage = 'The component is still doing transport work itself, so the retry and message handling are mixed with the mapping logic.';
        this.isLoading = false;
      },
    });
  }

  protected setView(view: SupportTicketView): void {
    this.currentView = view;
    this.syncSelection();
  }

  protected setOwner(owner: SupportTicketOwnerFilter): void {
    this.currentOwner = owner;
    this.syncSelection();
  }

  protected selectTicket(ticketId: number): void {
    this.selectedTicketId = ticketId;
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
  }

  private syncSelection(): void {
    const currentSelectionVisible = this.visibleTickets.some((ticket) => ticket.id === this.selectedTicketId);

    if (!currentSelectionVisible) {
      this.selectedTicketId = this.visibleTickets[0]?.id ?? 0;
    }
  }
}
