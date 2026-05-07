import { Routes } from '@angular/router';
import { coordinatorAccessGuard } from './request-edit.guard';
import { RequestDetailPageComponent } from './request-detail.page';
import { RequestEditPageComponent } from './request-edit.page';
import { RequestListPageComponent } from './request-list.page';
import { workflowRequestResolver } from './request.resolver';
import { RequestsShellPageComponent } from './requests-shell.page';
import { WorkspaceOverviewPageComponent } from './workspace-overview.page';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'overview',
  },
  {
    path: 'overview',
    component: WorkspaceOverviewPageComponent,
  },
  {
    path: 'requests',
    component: RequestsShellPageComponent,
    children: [
      {
        path: '',
        component: RequestListPageComponent,
      },
      {
        path: ':requestId',
        component: RequestDetailPageComponent,
        resolve: {
          request: workflowRequestResolver,
        },
      },
      {
        path: ':requestId/edit',
        component: RequestEditPageComponent,
        canActivate: [coordinatorAccessGuard],
        resolve: {
          request: workflowRequestResolver,
        },
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'overview',
  },
];