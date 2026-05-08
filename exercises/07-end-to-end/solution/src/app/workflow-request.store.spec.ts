import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { workflowRequestFixtures } from './testing/workflow-request.fixtures';
import { WorkflowRequestStore } from './workflow-request.store';

describe('WorkflowRequestStore', () => {
  let httpController: HttpTestingController;
  let store: WorkflowRequestStore;

  beforeEach(() => {
    vi.useFakeTimers();

    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    store = TestBed.inject(WorkflowRequestStore);
    httpController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpController.verify();
    vi.useRealTimers();
  });

  it('seeds request data through HttpClient and updates the summary signals', async () => {
    const loadPromise = firstValueFrom(store.ensureLoaded());
    const request = httpController.expectOne('/workflow-requests.json');

    expect(store.loading()).toBe(true);
    expect(store.error()).toBeNull();

    request.flush(workflowRequestFixtures);
    await vi.advanceTimersByTimeAsync(180);

    await expect(loadPromise).resolves.toEqual(workflowRequestFixtures);
    expect(store.requests()).toEqual(workflowRequestFixtures);
    expect(store.summary()).toEqual({
      total: 2,
      scheduled: 1,
      coordinatorOwned: 1,
      highRisk: 1,
    });
    expect(store.loading()).toBe(false);
  });

  it('records an error message when the initial request catalog load fails', async () => {
    const loadPromise = firstValueFrom(store.ensureLoaded());
    const request = httpController.expectOne('/workflow-requests.json');

    request.flush('Request catalog unavailable', {
      status: 500,
      statusText: 'Server Error',
    });

    await vi.advanceTimersByTimeAsync(180);

    await expect(loadPromise).resolves.toEqual([]);
    expect(store.requests()).toEqual([]);
    expect(store.error()).toBe('The request catalog could not be loaded. Refresh the page or retry later.');
    expect(store.loading()).toBe(false);
  });
});