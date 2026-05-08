import { Injectable, StateKey, TransferState, inject, makeStateKey } from '@angular/core';
import { CatalogItem, catalogItems, findCatalogItem } from './catalog.data';

const catalogItemsStateKey = makeStateKey<CatalogItem[]>('ssr-exercise.catalog-items');

function catalogItemStateKey(slug: string): StateKey<CatalogItem> {
  return makeStateKey<CatalogItem>(`ssr-exercise.catalog-item.${slug}`);
}

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly transferState = inject(TransferState);

  listItems(): CatalogItem[] {
    return this.readThroughState(catalogItemsStateKey, () => catalogItems);
  }

  getItem(slug: string): CatalogItem {
    return this.readThroughState(catalogItemStateKey(slug), () => {
      const item = findCatalogItem(slug);

      if (!item) {
        throw new Error(`Unknown catalog item: ${slug}`);
      }

      return item;
    });
  }

  private readThroughState<T>(stateKey: StateKey<T>, factory: () => T): T {
    if (this.transferState.hasKey(stateKey)) {
      const value = this.transferState.get(stateKey, undefined as T);

      this.transferState.remove(stateKey);
      return value;
    }

    const value = factory();

    this.transferState.set(stateKey, value);
    return value;
  }
}