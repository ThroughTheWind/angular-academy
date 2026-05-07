import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { OperationsWorkspaceService } from './operations-workspace.service';

export const coordinatorAccessGuard: CanActivateFn = (route) => {
  const workspace = inject(OperationsWorkspaceService);
  const router = inject(Router);

  if (workspace.coordinatorAccess()) {
    return true;
  }

  const requestId = route.paramMap.get('requestId');

  if (!requestId) {
    return router.createUrlTree(['/requests']);
  }

  return router.createUrlTree(['/requests', requestId]);
};