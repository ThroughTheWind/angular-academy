import { Component, input, output } from '@angular/core';
import {
  ownerFilterLabels,
  ownerFilters,
  queueViewLabels,
  queueViews,
  SupportTicketOwnerFilter,
  SupportTicketView,
} from './support-ticket.model';

@Component({
  selector: 'app-queue-filter-bar',
  imports: [],
  templateUrl: './queue-filter-bar.html',
  styleUrl: './queue-filter-bar.scss',
})
export class QueueFilterBarComponent {
  readonly currentView = input.required<SupportTicketView>();
  readonly currentOwner = input.required<SupportTicketOwnerFilter>();
  readonly viewChange = output<SupportTicketView>();
  readonly ownerChange = output<SupportTicketOwnerFilter>();

  protected readonly views = queueViews;
  protected readonly viewLabels = queueViewLabels;
  protected readonly owners = ownerFilters;
  protected readonly ownerLabels = ownerFilterLabels;

  protected onOwnerChange(event: Event): void {
    const owner = (event.target as HTMLSelectElement).value as SupportTicketOwnerFilter;
    this.ownerChange.emit(owner);
  }
}