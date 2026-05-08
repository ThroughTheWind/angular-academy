import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from './catalog.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-grid">
      <article class="panel panel--hero">
        <p class="panel__eyebrow">Prerendered route</p>
        <h2>Tea catalog</h2>
        <p class="panel__copy">
          This index stays stable enough to prerender. It teaches the route-level choice first,
          then leaves request-aware detail and browser-only state to smaller follow-up routes.
        </p>
      </article>

      <section class="page-grid__cards" aria-label="Catalog items">
        @for (item of items; track item.slug) {
          <article class="panel panel--card">
            <div class="panel__stack">
              <p class="panel__label">{{ item.slug }}</p>
              <h3>{{ item.name }}</h3>
              <p class="panel__copy">{{ item.summary }}</p>
            </div>

            <a class="panel__link" [routerLink]="['/catalog', item.slug]">
              Inspect {{ item.name }}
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
  readonly items = inject(CatalogService).listItems();
}