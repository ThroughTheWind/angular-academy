import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, UrlTree, convertToParamMap, provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { coordinatorAccessGuard } from './request-edit.guard';
import { WorkflowRequestStore } from './workflow-request.store';

describe('coordinatorAccessGuard', () => {
  const coordinatorAccess = vi.fn();
  let router: Router;

  beforeEach(() => {
    coordinatorAccess.mockReset();

    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: WorkflowRequestStore,
          useValue: {
            coordinatorAccess,
          },
        },
      ],
    });

    router = TestBed.inject(Router);
  });

  it('allows navigation when coordinator access is enabled', () => {
    coordinatorAccess.mockReturnValue(true);

    const route = {
      paramMap: convertToParamMap({ requestId: '101' }),
    } as ActivatedRouteSnapshot;

    const result = TestBed.runInInjectionContext(() => coordinatorAccessGuard(route, {} as never));

    expect(result).toBe(true);
  });

  it('redirects to the detail route when the user lacks coordinator access for a specific request', () => {
    coordinatorAccess.mockReturnValue(false);

    const route = {
      paramMap: convertToParamMap({ requestId: '101' }),
    } as ActivatedRouteSnapshot;

    const result = TestBed.runInInjectionContext(() => coordinatorAccessGuard(route, {} as never)) as UrlTree;

    expect(router.serializeUrl(result)).toBe('/requests/101');
  });
});