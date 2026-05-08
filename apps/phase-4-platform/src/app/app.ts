import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PlatformPreferencesService } from './platform-preferences.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly preferences = inject(PlatformPreferencesService);

  protected changeLocale(locale: string): void {
    if (locale === 'en-US' || locale === 'fr-FR') {
      this.preferences.setLocale(locale);
    }
  }

  protected toggleSession(): void {
    this.preferences.toggleSignedIn();
  }
}
