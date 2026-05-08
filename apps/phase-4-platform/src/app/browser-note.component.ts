import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { PlatformPreferencesService } from './platform-preferences.service';

@Component({
  selector: 'app-browser-note',
  standalone: true,
  template: `
    <section class="browser-note">
      <h3>{{ preferences.copy().browserNoteTitle }}</h3>
      <p>{{ preferences.copy().browserNoteSummary }}</p>

      @if (showSavedNote()) {
        <p class="browser-note__status">{{ preferences.copy().browserNoteLoaded }}</p>
      } @else {
        <p class="browser-note__status">{{ preferences.copy().browserNoteEmpty }}</p>
      }

      <button type="button" class="browser-note__button" (click)="toggleNote()">
        {{ showSavedNote() ? preferences.copy().clearSavedNote : preferences.copy().persistSavedNote }}
      </button>
    </section>
  `,
  styles: `
    .browser-note {
      display: grid;
      gap: 0.9rem;
      border: 1px dashed rgba(143, 68, 33, 0.35);
      border-radius: 1.2rem;
      background: rgba(250, 241, 227, 0.78);
      padding: 1.15rem;
    }

    .browser-note p,
    .browser-note h3 {
      margin: 0;
    }

    .browser-note p {
      color: var(--ink-soft);
      line-height: 1.65;
    }

    .browser-note__status {
      color: var(--ink);
      font-weight: 600;
    }

    .browser-note__button {
      justify-self: start;
      border: 0;
      border-radius: 999px;
      background: #8f4421;
      color: white;
      cursor: pointer;
      padding: 0.72rem 1rem;
    }
  `,
})
export class BrowserNoteComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'angular-academy:phase-4-saved-note';

  readonly preferences = inject(PlatformPreferencesService);
  readonly showSavedNote = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      this.showSavedNote.set(window.localStorage.getItem(this.storageKey) === 'expanded');
    });
  }

  toggleNote(): void {
    const nextValue = !this.showSavedNote();

    this.showSavedNote.set(nextValue);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (nextValue) {
      window.localStorage.setItem(this.storageKey, 'expanded');
      return;
    }

    window.localStorage.removeItem(this.storageKey);
  }
}