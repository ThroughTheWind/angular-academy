import { Component, inject } from '@angular/core';
import { QueueFilterBarComponent } from './queue-filter-bar';
import { QueueSummaryComponent } from './queue-summary';
import { SupportQueueStore } from './support-queue.service';
import { SupportTicketOwnerFilter, SupportTicketView } from './support-ticket.model';
import { TicketListComponent } from './ticket-list';

@Component({
  selector: 'app-root',
  imports: [QueueFilterBarComponent, QueueSummaryComponent, TicketListComponent],
  providers: [SupportQueueStore],
  template: `
    <main class="exercise-shell">
      <header class="exercise-header">
        <p class="eyebrow">Angular Academy solution</p>
        <h1>Support queue workbench</h1>
        <p class="intro">
          The component tree stayed stable, but the feature state moved into a dedicated service.
          Filters, persistence, selection, and derived summary logic now have one owner instead of
          competing with layout orchestration inside the root component.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Why this service split works</h2>
          <ol>
            <li>The service owns filters, selection, persistence, and ticket mutations.</li>
            <li>The provider scope stays at the feature root instead of becoming implicit global state.</li>
            <li>The summary is derived beside the state it depends on.</li>
            <li>The root component still shows how the screen is composed and which events matter.</li>
          </ol>
        </aside>

        <section class="workspace-panel" aria-label="Support queue workbench">
          <app-queue-filter-bar
            [currentView]="currentView()"
            [currentOwner]="currentOwner()"
            (viewChange)="setView($event)"
            (ownerChange)="setOwner($event)"
          />

          <div class="workspace-grid">
            <app-queue-summary [summary]="summary()" [selectedTicket]="selectedTicket()" />

            <app-ticket-list
              [tickets]="visibleTickets()"
              [selectedTicketId]="selectedTicketId()"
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
  private readonly store = inject(SupportQueueStore);

  protected readonly currentView = this.store.currentView;
  protected readonly currentOwner = this.store.currentOwner;
  protected readonly selectedTicketId = this.store.selectedTicketId;
  protected readonly visibleTickets = this.store.visibleTickets;
  protected readonly summary = this.store.summary;
  protected readonly selectedTicket = this.store.selectedTicket;

  protected setView(view: SupportTicketView): void {
    this.store.setView(view);
  }

  protected setOwner(owner: SupportTicketOwnerFilter): void {
    this.store.setOwner(owner);
  }

  protected selectTicket(ticketId: number): void {
    this.store.selectTicket(ticketId);
  }

  protected toggleResolved(ticketId: number): void {
    this.store.toggleResolved(ticketId);
  }

  protected toggleEscalation(ticketId: number): void {
    this.store.toggleEscalation(ticketId);
  }
}
