import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-workspace-overview-page',
  imports: [RouterLink],
  template: `
    <section class="route-panel">
      <h2>Starter route map</h2>
      <p>
        The routes already work, but related request screens are split across separate top-level paths.
        Access decisions are still made inside routed components, which means navigation can succeed before
        the feature even knows whether it should.
      </p>

      <div class="route-card-grid">
        <article class="task-card">
          <h3>Current top-level paths</h3>
          <ul class="route-list">
            <li><code>/overview</code></li>
            <li><code>/requests</code></li>
            <li><code>/request/:requestId</code></li>
            <li><code>/edit/:requestId</code></li>
          </ul>
        </article>

        <article class="task-card">
          <h3>What feels off</h3>
          <p>
            Detail and edit screens belong to the same request feature, but their route hierarchy does not show
            that relationship clearly.
          </p>
          <a routerLink="/requests" class="inline-link">Open the request list</a>
        </article>
      </div>
    </section>
  `,
})
export class WorkspaceOverviewPageComponent {}