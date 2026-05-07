import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { OperationsWorkspaceService } from './operations-workspace.service';
import { WorkflowRequest } from './workflow-request.model';

export const workflowRequestResolver: ResolveFn<WorkflowRequest | undefined> = (route) => {
  const workspace = inject(OperationsWorkspaceService);
  const requestId = Number(route.paramMap.get('requestId'));

  return workspace.getRequestById(requestId);
};