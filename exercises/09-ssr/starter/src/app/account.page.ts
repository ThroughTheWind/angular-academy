import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <article class="account-card">
      <p class="account-card__eyebrow">Client-rendered route</p>
      <h2>Account preferences</h2>
      <p>
        This page stands in for browser-heavy state such as saved drafts, local device preferences,
        or auth-aware interactions that the first public SSR slice should not force into the shared
        server HTML.
      </p>
      <p>
        Use it as the comparison surface when deciding which routes actually need SSR and which ones
        only need a safe browser boundary.
      </p>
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

    .account-card__eyebrow {
      color: var(--accent-strong);
      font-size: 0.82rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
  `,
})
export class AccountPage {}