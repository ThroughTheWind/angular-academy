import { Routes } from '@angular/router';
import { RequestDetailPageComponent } from './request-detail.page';
import { RequestEditorPageComponent } from './request-editor.page';
import { coordinatorAccessGuard } from './request-edit.guard';
import { RequestListPageComponent } from './request-list.page';
import { workflowRequestResolver } from './request.resolver';
import { OverviewPageComponent } from './overview.page';

export const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		redirectTo: 'overview',
	},
	{
		path: 'overview',
		component: OverviewPageComponent,
	},
	{
		path: 'requests',
		children: [
			{
				path: '',
				component: RequestListPageComponent,
			},
			{
				path: 'new',
				component: RequestEditorPageComponent,
				data: {
					mode: 'create',
				},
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
				component: RequestEditorPageComponent,
				canActivate: [coordinatorAccessGuard],
				resolve: {
					request: workflowRequestResolver,
				},
				data: {
					mode: 'edit',
				},
			},
		],
	},
	{
		path: '**',
		redirectTo: 'overview',
	},
];
