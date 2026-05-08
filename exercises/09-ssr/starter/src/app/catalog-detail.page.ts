import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BrowserNoteComponent } from './browser-note.component';
import { CatalogItem } from './catalog.data';

@Component({
  standalone: true,
  imports: [BrowserNoteComponent, RouterLink],
  template: `
    <section class="detail-grid">
      <article class="detail-card detail-card--hero">
        <a class="detail-card__back" routerLink="/catalog">Back to catalog</a>
        <p class="detail-card__eyebrow">Server-rendered route</p>
        <h2>{{ item.name }}</h2>
        <p class="detail-card__copy">{{ item.summary }}</p>
      </article>

      <article class="detail-card">
        <h3>Rendering choice</h3>
        <p>{{ item.renderingChoice }}</p>
      </article>

      <article class="detail-card">
        <h3>Browser boundary</h3>
        <p>{{ item.browserBoundary }}</p>
      </article>

      <article class="detail-card">
        <h3>Hydration risk</h3>
        <p>{{ item.hydrationRisk }}</p>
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
  readonly item = inject(ActivatedRoute).snapshot.data['item'] as CatalogItem;
}