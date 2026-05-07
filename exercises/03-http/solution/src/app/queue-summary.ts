import { Component, input } from '@angular/core';
import { QueueSummary, SupportTicket } from './support-ticket.model';

@Component({
  selector: 'app-queue-summary',
  imports: [],
  templateUrl: './queue-summary.html',
  styleUrl: './queue-summary.scss',
})
export class QueueSummaryComponent {
  readonly summary = input.required<QueueSummary>();
  readonly selectedTicket = input<SupportTicket | undefined>();
}