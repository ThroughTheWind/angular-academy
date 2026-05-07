import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { SupportTicket, SupportTicketApiResponse } from './support-ticket.model';

@Injectable({ providedIn: 'root' })
export class SupportQueueApiService {
  private readonly http = inject(HttpClient);

  loadTickets(): Observable<SupportTicket[]> {
    return this.http.get<SupportTicketApiResponse>('support-queue-response.json').pipe(
      map((response) =>
        response.items.map((item) => ({
          id: item.ticket_id,
          title: item.ticket_title,
          customer: item.customer_name,
          owner: item.assigned_owner,
          escalated: item.needs_escalation,
          resolved: item.is_resolved,
          summary: item.status_note,
          nextStep: item.follow_up_note,
        })),
      ),
    );
  }
}