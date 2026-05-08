import { Routes } from '@angular/router';
import { catalogItemResolver } from './catalog-item.resolver';

export const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		redirectTo: 'catalog',
	},
	{
		path: 'catalog',
		title: 'Tea catalog',
		loadComponent: () => import('./catalog.page').then((module) => module.CatalogPage),
	},
	{
		path: 'catalog/:slug',
		title: 'Catalog detail',
		resolve: {
			item: catalogItemResolver,
		},
		loadComponent: () =>
			import('./catalog-detail.page').then((module) => module.CatalogDetailPage),
	},
	{
		path: 'account',
		title: 'Account preferences',
		loadComponent: () => import('./account.page').then((module) => module.AccountPage),
	},
	{
		path: '**',
		redirectTo: 'catalog',
	},
];
