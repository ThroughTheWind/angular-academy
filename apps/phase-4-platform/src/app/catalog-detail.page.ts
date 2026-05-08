import { effect, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BrowserNoteComponent } from './browser-note.component';
import { CatalogItem } from './catalog.data';
import { PlatformPreferencesService } from './platform-preferences.service';
import { platformRuntimeConfig } from './platform-runtime-config';

@Component({
  standalone: true,
  imports: [BrowserNoteComponent, RouterLink],
  template: `
    <section class="detail-grid">
      <article class="detail-card detail-card--hero">
        <a class="detail-card__back" routerLink="/catalog">{{ preferences.copy().backToCatalog }}</a>
        <p class="detail-card__eyebrow">{{ preferences.copy().detailEyebrow }}</p>
        <h2>{{ itemName() }}</h2>
        <p class="detail-card__copy">{{ itemSummary() }}</p>
        <dl class="detail-card__facts">
          <div>
            <dt>{{ preferences.copy().priceLabel }}</dt>
            <dd>{{ formatPrice() }}</dd>
          </div>
          <div>
            <dt>{{ preferences.copy().restockLabel }}</dt>
            <dd>{{ formatDate(item.restockDate) }}</dd>
          </div>
        </dl>
      </article>

      <article class="detail-card">
        <h3>{{ preferences.copy().renderingChoiceTitle }}</h3>
        <p>{{ item.renderingChoice }}</p>
      </article>

      <article class="detail-card">
        <h3>{{ preferences.copy().browserBoundaryTitle }}</h3>
        <p>{{ item.browserBoundary }}</p>
      </article>

      <article class="detail-card">
        <h3>{{ preferences.copy().hydrationRiskTitle }}</h3>
        <p>{{ item.hydrationRisk }}</p>
      </article>

      <article class="detail-card">
        <h3>{{ preferences.copy().runtimeConfigTitle }}</h3>
        <p>
          {{ preferences.copy().runtimeConfigLabel }} {{ runtimeConfig.releaseChannel }} ·
          {{ preferences.copy().deliveryWindowLabel }} {{ runtimeConfig.updateWindowMinutes }} min ·
          {{ preferences.copy().supportLabel }} {{ runtimeConfig.supportEmail }}
        </p>
      </article>

      <app-browser-note />
    </section>
  `,
  styles: `
    .detail-grid {
      display: grid;
      gap: 1rem;
    }

    .detail-card {
      display: grid;
      gap: 0.85rem;
      border: 1px solid rgba(31, 41, 55, 0.1);
      border-radius: 1.45rem;
      background: var(--surface);
      box-shadow: 0 18px 40px rgba(121, 91, 46, 0.09);
      padding: 1.35rem;
    }

    .detail-card--hero {
      background: linear-gradient(145deg, rgba(255, 251, 245, 0.95), rgba(238, 219, 193, 0.94));
    }

    .detail-card h3,
    .detail-card p {
      margin: 0;
    }

    .detail-card p {
      color: var(--ink-soft);
      line-height: 1.7;
    }

    .detail-card__facts {
      display: grid;
      gap: 0.65rem;
      margin: 0;
    }

    .detail-card__facts div {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }

    .detail-card__facts dt,
    .detail-card__facts dd {
      margin: 0;
    }

    .detail-card__facts dd {
      font-weight: 700;
    }

    .detail-card__back,
    .detail-card__eyebrow {
      color: var(--accent-strong);
      font-weight: 700;
    }

    .detail-card__eyebrow {
      font-size: 0.82rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
  `,
})
export class CatalogDetailPage {
  private readonly title = inject(Title);

  readonly preferences = inject(PlatformPreferencesService);
  readonly item = inject(ActivatedRoute).snapshot.data['item'] as CatalogItem;
  readonly runtimeConfig = platformRuntimeConfig;

  constructor() {
    effect(() => {
      this.title.setTitle(`${this.item.name[this.preferences.locale()]} | Phase 4 platform`);
    });
  }

  protected itemName(): string {
    return this.item.name[this.preferences.locale()];
  }

  protected itemSummary(): string {
    return this.item.summary[this.preferences.locale()];
  }

  protected formatPrice(): string {
    const locale = this.preferences.locale();
    const currency = locale === 'fr-FR' ? 'EUR' : 'USD';

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).format(this.item.price);
  }

  protected formatDate(date: string): string {
    return new Intl.DateTimeFormat(this.preferences.locale(), {
      dateStyle: 'long',
    }).format(new Date(date));
  }
}