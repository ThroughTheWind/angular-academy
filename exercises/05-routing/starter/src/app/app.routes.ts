import { Routes } from '@angular/router';
import { RequestDetailPageComponent } from './request-detail.page';
import { RequestEditPageComponent } from './request-edit.page';
import { RequestListPageComponent } from './request-list.page';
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
    component: RequestListPageComponent,
  },
  {
    path: 'request/:requestId',
    component: RequestDetailPageComponent,
  },
  {
    path: 'edit/:requestId',
    component: RequestEditPageComponent,
  },
  {
    path: '**',
    redirectTo: 'overview',
  },
];