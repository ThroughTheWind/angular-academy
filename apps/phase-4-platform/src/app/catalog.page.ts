import { effect, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CatalogItem } from './catalog.data';
import { CatalogService } from './catalog.service';
import { PlatformPreferencesService } from './platform-preferences.service';
import { platformRuntimeConfig } from './platform-runtime-config';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-grid">
      <article class="panel panel--hero">
        <p class="panel__eyebrow">{{ preferences.copy().catalogEyebrow }}</p>
        <h2>{{ preferences.copy().catalogTitle }}</h2>
        <p class="panel__copy">{{ preferences.copy().catalogSummary }}</p>
        <p class="panel__meta">
          {{ preferences.copy().runtimeConfigLabel }} {{ runtimeConfig.releaseChannel }} ·
          {{ preferences.copy().edgeCacheLabel }} {{ runtimeConfig.edgeCacheRegion }}
        </p>
      </article>

      <section class="page-grid__cards" aria-label="Catalog items">
        @for (item of items; track item.slug) {
          <article class="panel panel--card">
            <div class="panel__stack">
              <p class="panel__label">{{ item.slug }}</p>
              <h3>{{ itemName(item) }}</h3>
              <p class="panel__copy">{{ itemSummary(item) }}</p>
              <dl class="panel__facts">
                <div>
                  <dt>{{ preferences.copy().priceLabel }}</dt>
                  <dd>{{ formatPrice(item) }}</dd>
                </div>
                <div>
                  <dt>{{ preferences.copy().restockLabel }}</dt>
                  <dd>{{ formatDate(item.restockDate) }}</dd>
                </div>
              </dl>
            </div>

            <a class="panel__link" [routerLink]="['/catalog', item.slug]">
              {{ preferences.copy().inspectLabel }} {{ itemName(item) }}
            </a>
          </article>
        }
      </section>
    </section>
  `,
  styles: `
    .page-grid {
      display: grid;
      gap: 1.25rem;
    }

    .page-grid__cards {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    }

    .panel {
      border: 1px solid rgba(31, 41, 55, 0.1);
      border-radius: 1.5rem;
      background: var(--surface);
      box-shadow: 0 18px 40px rgba(121, 91, 46, 0.09);
      padding: 1.4rem;
    }

    .panel--hero {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(250, 237, 216, 0.92));
    }

    .panel--card {
      display: grid;
      gap: 1rem;
      align-content: space-between;
    }

    .panel__stack {
      display: grid;
      gap: 0.75rem;
    }

    .panel__eyebrow,
    .panel__label {
      margin: 0;
      color: var(--accent-strong);
      font-size: 0.85rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    .panel__copy {
      margin: 0;
      color: var(--ink-soft);
      line-height: 1.7;
    }

    .panel__meta {
      margin: 0;
      color: var(--accent-strong);
      font-size: 0.94rem;
      font-weight: 600;
    }

    .panel__facts {
      display: grid;
      gap: 0.65rem;
      margin: 0;
    }

    .panel__facts div {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }

    .panel__facts dt,
    .panel__facts dd {
      margin: 0;
    }

    .panel__facts dt {
      color: var(--ink-soft);
    }

    .panel__facts dd {
      font-weight: 700;
    }

    .panel__link {
      align-self: start;
      color: var(--accent-strong);
      font-weight: 700;
      text-decoration-thickness: 0.08em;
      text-underline-offset: 0.18em;
    }
  `,
})
export class CatalogPage {
  private readonly title = inject(Title);

  readonly preferences = inject(PlatformPreferencesService);
  readonly items = inject(CatalogService).listItems();
  readonly runtimeConfig = platformRuntimeConfig;

  constructor() {
    effect(() => {
      this.title.setTitle(`${this.preferences.copy().catalogTitle} | Phase 4 platform`);
    });
  }

  protected itemName(item: CatalogItem): string {
    return item.name[this.preferences.locale()];
  }

  protected itemSummary(item: CatalogItem): string {
    return item.summary[this.preferences.locale()];
  }

  protected formatPrice(item: CatalogItem): string {
    const locale = this.preferences.locale();
    const currency = locale === 'fr-FR' ? 'EUR' : 'USD';

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).format(item.price);
  }

  protected formatDate(date: string): string {
    return new Intl.DateTimeFormat(this.preferences.locale(), {
      dateStyle: 'medium',
    }).format(new Date(date));
  }
}