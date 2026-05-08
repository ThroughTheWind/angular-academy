import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { WorkflowRequest } from './workflow-request.model';
import { WorkflowRequestStore } from './workflow-request.store';

export const workflowRequestResolver: ResolveFn<WorkflowRequest | undefined> = (route) => {
  const requestStore = inject(WorkflowRequestStore);
  const requestId = Number(route.paramMap.get('requestId'));

  return requestStore.resolveRequest(requestId);
};