import { Component, inject } from '@angular/core';
import { QueueFilterBarComponent } from './queue-filter-bar';
import { QueueSummaryComponent } from './queue-summary';
import {
  buildQueueSummary,
  ownerFilters,
  queueViews,
  SupportTicket,
  SupportTicketOwnerFilter,
  SupportTicketView,
} from './support-ticket.model';
import { SupportQueueApiService } from './support-queue-api.service';
import { TicketListComponent } from './ticket-list';

@Component({
  selector: 'app-root',
  imports: [QueueFilterBarComponent, QueueSummaryComponent, TicketListComponent],
  template: `
    <main class="exercise-shell">
      <header class="exercise-header">
        <p class="eyebrow">Angular Academy solution</p>
        <h1>Support queue workbench</h1>
        <p class="intro">
          The screen-specific UI states stay in the component, but the transport work moved into a
          data-access service. The component no longer knows the raw response shape, which keeps the
          support-queue screen easier to review and evolve.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Why this split works</h2>
          <ol>
            <li>The data-access service owns the transport call and response mapping.</li>
            <li>The component still decides which screen state the user sees.</li>
            <li>The child components still receive the same UI-facing data shape.</li>
            <li>The API contract can now change without forcing transport fields into the template.</li>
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
  private readonly queueApi = inject(SupportQueueApiService);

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

    this.queueApi.loadTickets().subscribe({
      next: (response) => {
        this.tickets = response;
        this.isLoading = false;
        this.syncSelection();
      },
      error: () => {
        this.errorMessage = 'The queue request failed. Retry from the screen, but keep the UI wording local to this component.';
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
