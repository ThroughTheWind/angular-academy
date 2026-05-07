import { Injectable } from '@angular/core';
import { ChangeRequestDraft } from './change-request.model';

@Injectable({ providedIn: 'root' })
export class ChangeRequestGateway {
  async submitRequest(draft: ChangeRequestDraft): Promise<{ confirmationId: string }> {
    await new Promise((resolve) => setTimeout(resolve, 350));

    if (draft.requestName.toLowerCase().includes('freeze')) {
      throw new Error('A release freeze is active for requests with that label. Rename the request or schedule it after the freeze window.');
    }

    return {
      confirmationId: `REQ-${draft.owner.slice(0, 3).toUpperCase()}-${draft.startDate.replaceAll('-', '')}`,
    };
  }
}