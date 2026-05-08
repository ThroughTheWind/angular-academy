import { effect, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { PlatformPreferencesService } from './platform-preferences.service';
import { platformRuntimeConfig } from './platform-runtime-config';

@Component({
  standalone: true,
  template: `
    <article class="account-card">
      <p class="account-card__eyebrow">{{ preferences.copy().accountEyebrow }}</p>
      <h2>{{ preferences.copy().accountTitle }}</h2>

      @if (preferences.signedIn()) {
        <p>{{ preferences.copy().accountSignedInSummary }}</p>
        <p>{{ preferences.copy().accountPermissionSummary }}</p>
      } @else {
        <p>{{ preferences.copy().accountSignedOutSummary }}</p>
        <p>{{ preferences.copy().accountBoundarySummary }}</p>
      }

      <button type="button" class="account-card__action" (click)="preferences.toggleSignedIn()">
        {{ preferences.signedIn() ? preferences.copy().signOut : preferences.copy().signIn }}
      </button>

      <dl class="account-card__facts" aria-label="Platform runtime details">
        <div>
          <dt>{{ preferences.copy().runtimeConfigLabel }}</dt>
          <dd>{{ runtimeConfig.releaseChannel }}</dd>
        </div>
        <div>
          <dt>{{ preferences.copy().supportLabel }}</dt>
          <dd>{{ runtimeConfig.supportEmail }}</dd>
        </div>
        <div>
          <dt>{{ preferences.copy().localeLabel }}</dt>
          <dd>{{ preferences.locale() }}</dd>
        </div>
      </dl>
    </article>
  `,
  styles: `
    .account-card {
      display: grid;
      gap: 1rem;
      border: 1px solid rgba(31, 41, 55, 0.1);
      border-radius: 1.5rem;
      background: var(--surface);
      box-shadow: 0 18px 40px rgba(121, 91, 46, 0.09);
      padding: 1.4rem;
    }

    .account-card h2,
    .account-card p {
      margin: 0;
    }

    .account-card p {
      color: var(--ink-soft);
      line-height: 1.7;
    }

    .account-card__action {
      justify-self: start;
      border: 0;
      border-radius: 999px;
      background: #8f4421;
      color: white;
      cursor: pointer;
      padding: 0.72rem 1rem;
    }

    .account-card__facts {
      display: grid;
      gap: 0.7rem;
      margin: 0;
    }

    .account-card__facts div {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }

    .account-card__facts dt,
    .account-card__facts dd {
      margin: 0;
    }

    .account-card__facts dd {
      font-weight: 700;
    }

    .account-card__eyebrow {
      color: var(--accent-strong);
      font-size: 0.82rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
  `,
})
export class AccountPage {
  private readonly title = inject(Title);

  readonly preferences = inject(PlatformPreferencesService);
  readonly runtimeConfig = platformRuntimeConfig;

  constructor() {
    effect(() => {
      this.title.setTitle(`${this.preferences.copy().accountTitle} | Phase 4 platform`);
    });
  }
}