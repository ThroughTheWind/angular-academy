import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

export type SupportedLocale = 'en-US' | 'fr-FR';

const localeOptions = [
  { value: 'en-US', label: 'English (US)' },
  { value: 'fr-FR', label: 'Francais (FR)' },
] as const;

const copyByLocale = {
  'en-US': {
    skipToContent: 'Skip to main content',
    shellEyebrow: 'Phase 4 platform scaffold',
    shellTitle: 'Platform routes with SSR, auth, and locale boundaries',
    shellSummary:
      'This app turns the Phase 4 platform surface into one runnable Angular SSR scaffold. It keeps render modes, client-only session state, and localized formatting visible on the main routes.',
    localeLabel: 'Locale',
    signIn: 'Simulate sign-in',
    signOut: 'Sign out',
    sessionSignedIn: 'Protected account content is available in the browser session preview.',
    sessionSignedOut: 'The account route is visible, but protected content stays in a signed-out preview state.',
    navCatalog: 'Catalog',
    navDetail: 'Detail route',
    navAccount: 'Account',
    catalogEyebrow: 'Prerendered route',
    catalogTitle: 'Tea catalog',
    catalogSummary:
      'The catalog index remains stable enough to prerender while still exposing delivery and localization concerns such as release channel messaging, price formatting, and route-level metadata.',
    runtimeConfigLabel: 'Runtime channel:',
    edgeCacheLabel: 'Edge cache:',
    priceLabel: 'Price',
    restockLabel: 'Next restock',
    inspectLabel: 'Inspect',
    backToCatalog: 'Back to catalog',
    detailEyebrow: 'Server-rendered detail route',
    renderingChoiceTitle: 'Rendering choice',
    browserBoundaryTitle: 'Browser boundary',
    hydrationRiskTitle: 'Hydration risk',
    runtimeConfigTitle: 'Delivery and runtime surface',
    deliveryWindowLabel: 'Update window:',
    supportLabel: 'Support:',
    browserNoteTitle: 'Browser-only saved note',
    browserNoteSummary:
      'This panel represents client-only preference state that must stay out of the shared server HTML until hydration finishes.',
    browserNoteLoaded: 'Stored browser notes are available after hydration.',
    browserNoteEmpty: 'No saved browser note is loaded yet.',
    persistSavedNote: 'Persist saved note',
    clearSavedNote: 'Clear saved note',
    accountEyebrow: 'Client-rendered account route',
    accountTitle: 'Account workspace',
    accountSignedInSummary:
      'The account route now shows protected-preview content because the browser session toggle is enabled.',
    accountPermissionSummary:
      'Later modules can layer a real guard, interceptor, and server authorization on top of this same surface without changing the route shape.',
    accountSignedOutSummary:
      'The route intentionally stays client-rendered so browser-owned session state and locale persistence do not leak into the shared render path.',
    accountBoundarySummary:
      'Use this screen to teach which auth behavior belongs in Angular UI and which authority stays on the server.',
  },
  'fr-FR': {
    skipToContent: 'Aller au contenu principal',
    shellEyebrow: 'Base plateforme phase 4',
    shellTitle: 'Routes plateforme avec SSR, auth et limites de langue',
    shellSummary:
      'Cette application transforme la surface plateforme de la phase 4 en exemple Angular SSR executable. Elle garde visibles les modes de rendu, la session cote client et le formatage localise sur les routes principales.',
    localeLabel: 'Langue',
    signIn: 'Simuler la connexion',
    signOut: 'Se deconnecter',
    sessionSignedIn: 'Le contenu protege du compte est disponible dans la previsualisation navigateur.',
    sessionSignedOut: 'La route compte reste visible, mais le contenu protege reste en mode non connecte.',
    navCatalog: 'Catalogue',
    navDetail: 'Fiche',
    navAccount: 'Compte',
    catalogEyebrow: 'Route prerendue',
    catalogTitle: 'Catalogue de the',
    catalogSummary:
      'L index du catalogue reste assez stable pour le prerendu tout en exposant les decisions de diffusion, de formatage localise et de metadonnees.',
    runtimeConfigLabel: 'Canal runtime :',
    edgeCacheLabel: 'Cache edge :',
    priceLabel: 'Prix',
    restockLabel: 'Reassort',
    inspectLabel: 'Voir',
    backToCatalog: 'Retour au catalogue',
    detailEyebrow: 'Fiche rendue cote serveur',
    renderingChoiceTitle: 'Choix de rendu',
    browserBoundaryTitle: 'Limite navigateur',
    hydrationRiskTitle: 'Risque hydratation',
    runtimeConfigTitle: 'Surface diffusion et runtime',
    deliveryWindowLabel: 'Fenetre de mise a jour :',
    supportLabel: 'Support :',
    browserNoteTitle: 'Note enregistree cote navigateur',
    browserNoteSummary:
      'Ce panneau represente un etat client qui doit rester hors du HTML partage jusqu a la fin de l hydratation.',
    browserNoteLoaded: 'Les notes navigateur sont disponibles apres hydratation.',
    browserNoteEmpty: 'Aucune note navigateur n est chargee pour le moment.',
    persistSavedNote: 'Enregistrer la note',
    clearSavedNote: 'Effacer la note',
    accountEyebrow: 'Route compte rendue cote client',
    accountTitle: 'Espace compte',
    accountSignedInSummary:
      'La route compte affiche maintenant le contenu protege de demonstration car la session navigateur est activee.',
    accountPermissionSummary:
      'Les modules suivants pourront ajouter un vrai guard, un intercepteur et une autorisation serveur sur la meme surface.',
    accountSignedOutSummary:
      'La route reste volontairement rendue cote client pour que la session et la persistance de langue ne fuient pas dans le rendu partage.',
    accountBoundarySummary:
      'Utilisez cet ecran pour enseigner ce qui appartient a l interface Angular et ce qui reste sous autorite serveur.',
  },
} as const;

@Injectable({ providedIn: 'root' })
export class PlatformPreferencesService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly localeStorageKey = 'angular-academy:phase-4-locale';
  private readonly sessionStorageKey = 'angular-academy:phase-4-session';

  readonly locale = signal<SupportedLocale>('en-US');
  readonly signedIn = signal(false);
  readonly hydrated = signal(false);
  readonly copy = computed(() => copyByLocale[this.locale()]);
  readonly localeOptions = localeOptions;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        this.hydrated.set(true);
        return;
      }

      const storedLocale = window.localStorage.getItem(this.localeStorageKey);
      const storedSession = window.localStorage.getItem(this.sessionStorageKey);

      if (storedLocale === 'en-US' || storedLocale === 'fr-FR') {
        this.locale.set(storedLocale);
      }

      this.signedIn.set(storedSession === 'signed-in');
      this.hydrated.set(true);
    });
  }

  setLocale(locale: SupportedLocale): void {
    this.locale.set(locale);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    window.localStorage.setItem(this.localeStorageKey, locale);
  }

  toggleSignedIn(): void {
    const nextValue = !this.signedIn();

    this.signedIn.set(nextValue);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (nextValue) {
      window.localStorage.setItem(this.sessionStorageKey, 'signed-in');
      return;
    }

    window.localStorage.removeItem(this.sessionStorageKey);
  }
}