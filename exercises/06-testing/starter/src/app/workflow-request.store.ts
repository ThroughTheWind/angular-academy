import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, map, of, shareReplay, take, tap } from 'rxjs';
import {
  WorkflowRequest,
  WorkflowRequestDraft,
  WorkflowSummary,
} from './workflow-request.model';
import { WorkflowRequestApiService } from './workflow-request-api.service';

@Injectable({ providedIn: 'root' })
export class WorkflowRequestStore {
  private readonly api = inject(WorkflowRequestApiService);

  private readonly requestsState = signal<WorkflowRequest[]>([]);
  private readonly loadingState = signal(false);
  private readonly errorState = signal<string | null>(null);
  private readonly seededState = signal(false);
  private readonly coordinatorAccessState = signal(true);

  private loadRequest$: Observable<WorkflowRequest[]> | undefined;

  readonly requests = computed(() => this.requestsState());
  readonly loading = computed(() => this.loadingState());
  readonly error = computed(() => this.errorState());
  readonly coordinatorAccess = computed(() => this.coordinatorAccessState());
  readonly summary = computed<WorkflowSummary>(() => {
    const requests = this.requestsState();

    return {
      total: requests.length,
      scheduled: requests.filter((request) => request.status === 'scheduled').length,
      coordinatorOwned: requests.filter((request) => request.requiresCoordinator).length,
      highRisk: requests.filter((request) => request.risk === 'high').length,
    };
  });

  bootstrap(): void {
    if (this.seededState() || this.loadingState()) {
      return;
    }

    this.ensureLoaded().pipe(take(1)).subscribe();
  }

  ensureLoaded(): Observable<WorkflowRequest[]> {
    if (this.seededState()) {
      return of(this.requestsState());
    }

    if (!this.loadRequest$) {
      this.loadingState.set(true);
      this.errorState.set(null);

      this.loadRequest$ = this.api.getRequests().pipe(
        tap((requests) => {
          this.requestsState.set(requests);
          this.seededState.set(true);
        }),
        catchError(() => {
          this.errorState.set('The request catalog could not be loaded. Refresh the page or retry later.');
          return of([]);
        }),
        finalize(() => {
          this.loadingState.set(false);
          this.loadRequest$ = undefined;
        }),
        shareReplay({ bufferSize: 1, refCount: false }),
      );
    }

    return this.loadRequest$;
  }

  resolveRequest(requestId: number): Observable<WorkflowRequest | undefined> {
    return this.ensureLoaded().pipe(map((requests) => requests.find((request) => request.id === requestId)));
  }

  setCoordinatorAccess(hasAccess: boolean): void {
    this.coordinatorAccessState.set(hasAccess);
  }

  createRequest(draft: WorkflowRequestDraft): WorkflowRequest {
    const nextId = Math.max(200, ...this.requestsState().map((request) => request.id)) + 1;
    const request: WorkflowRequest = {
      id: nextId,
      ...draft,
      updatedAt: new Date().toISOString(),
    };

    this.requestsState.update((requests) => [request, ...requests]);

    return request;
  }

  updateRequest(requestId: number, draft: WorkflowRequestDraft): WorkflowRequest | undefined {
    let updatedRequest: WorkflowRequest | undefined;

    this.requestsState.update((requests) =>
      requests.map((request) => {
        if (request.id !== requestId) {
          return request;
        }

        updatedRequest = {
          ...request,
          ...draft,
          updatedAt: new Date().toISOString(),
        };

        return updatedRequest;
      }),
    );

    return updatedRequest;
  }

  deleteRequest(requestId: number): void {
    this.requestsState.update((requests) => requests.filter((request) => request.id !== requestId));
  }
}