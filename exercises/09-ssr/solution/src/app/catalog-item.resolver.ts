import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { CatalogItem } from './catalog.data';
import { CatalogService } from './catalog.service';

export const catalogItemResolver: ResolveFn<CatalogItem> = (route) => {
  const slug = route.paramMap.get('slug');

  if (!slug) {
    throw new Error('Catalog detail routes require an item slug.');
  }

  return inject(CatalogService).getItem(slug);
};