import { Injectable, signal } from '@angular/core';
import { starterRequests, WorkflowRequest } from './workflow-request.model';

@Injectable({ providedIn: 'root' })
export class OperationsWorkspaceService {
  private readonly accessState = signal(false);
  private readonly requestState = signal(starterRequests);

  readonly coordinatorAccess = this.accessState.asReadonly();
  readonly requests = this.requestState.asReadonly();

  setCoordinatorAccess(enabled: boolean): void {
    this.accessState.set(enabled);
  }

  getRequestById(requestId: number): WorkflowRequest | undefined {
    return this.requestState().find((request) => request.id === requestId);
  }
}