import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { WorkflowRequestStore } from './workflow-request.store';

export const coordinatorAccessGuard: CanActivateFn = (route) => {
  const requestStore = inject(WorkflowRequestStore);
  const router = inject(Router);

  if (requestStore.coordinatorAccess()) {
    return true;
  }

  const requestId = route.paramMap.get('requestId');

  if (!requestId) {
    return router.createUrlTree(['/requests']);
  }

  return router.createUrlTree(['/requests', requestId]);
};