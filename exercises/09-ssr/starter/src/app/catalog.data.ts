export interface CatalogItem {
  slug: string;
  name: string;
  summary: string;
  renderingChoice: string;
  browserBoundary: string;
  hydrationRisk: string;
}

export const catalogItems: CatalogItem[] = [
  {
    slug: 'green-tea-mug',
    name: 'Green tea mug',
    summary:
      'A public detail route where the main copy should reach the browser already rendered, while saved tasting notes stay browser-only.',
    renderingChoice:
      'Render this detail route on the server so route content, headings, and metadata arrive in the first response instead of waiting for client bootstrap.',
    browserBoundary:
      'Keep local preference or draft-note state behind an explicit browser boundary so the server never assumes local storage exists.',
    hydrationRisk:
      'If the browser injects a saved-note panel during the first hydrated pass, the server markup and browser markup diverge before Angular can reconcile them.',
  },
  {
    slug: 'matcha-whisk-set',
    name: 'Matcha whisk set',
    summary:
      'A route where SEO and first-response product details matter, but any saved brewing setup should still wait for the browser.',
    renderingChoice:
      'Server-render the product narrative and transfer its resolved data into hydration so the client does not refetch identical bootstrap content immediately.',
    browserBoundary:
      'Persist user-specific brewing notes or saved cart hints only after hydration, not during the initial shared render path.',
    hydrationRisk:
      'A conditional panel that depends on client storage can produce different initial structure on the browser than the server emitted.',
  },
  {
    slug: 'oolong-flight',
    name: 'Oolong tasting flight',
    summary:
      'A bundle-style listing item that belongs on the public catalog, while deeper personalized comparison behavior can stay client-only.',
    renderingChoice:
      'Keep the catalog index prerendered for stable discovery, and server-render only the routes whose request-time content or metadata genuinely changes the first response.',
    browserBoundary:
      'User-specific tasting comparisons belong in a deferred browser interaction instead of in the shared server HTML.',
    hydrationRisk:
      'If the first client render assumes a personalized comparison state that the server never saw, hydration becomes a markup mismatch instead of a clean enhancement.',
  },
];

export function findCatalogItem(slug: string): CatalogItem | undefined {
  return catalogItems.find((item) => item.slug === slug);
}