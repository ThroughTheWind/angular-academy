import { Component, input, output } from '@angular/core';
import { SupportTicket } from './support-ticket.model';

@Component({
  selector: 'app-ticket-list',
  imports: [],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.scss',
})
export class TicketListComponent {
  readonly tickets = input.required<SupportTicket[]>();
  readonly selectedTicketId = input.required<number>();
  readonly ticketSelect = output<number>();
  readonly resolvedToggle = output<number>();
  readonly escalationToggle = output<number>();
}