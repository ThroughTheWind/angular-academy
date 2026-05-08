import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, convertToParamMap } from '@angular/router';
import { firstValueFrom, of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { workflowRequestResolver } from './request.resolver';
import { workflowRequestFixtures } from './testing/workflow-request.fixtures';
import { WorkflowRequestStore } from './workflow-request.store';

describe('workflowRequestResolver', () => {
  const resolveRequest = vi.fn();

  beforeEach(() => {
    resolveRequest.mockReset();

    TestBed.configureTestingModule({
      providers: [
        {
          provide: WorkflowRequestStore,
          useValue: {
            resolveRequest,
          },
        },
      ],
    });
  });

  it('resolves the requested record by route parameter', async () => {
    resolveRequest.mockReturnValue(of(workflowRequestFixtures[0]));

    const route = {
      paramMap: convertToParamMap({ requestId: '101' }),
    } as ActivatedRouteSnapshot;

    const result = TestBed.runInInjectionContext(() => workflowRequestResolver(route, {} as never));

    await expect(firstValueFrom(result)).resolves.toEqual(workflowRequestFixtures[0]);
    expect(resolveRequest).toHaveBeenCalledWith(101);
  });
});