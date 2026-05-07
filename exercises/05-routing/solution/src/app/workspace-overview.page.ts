import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-workspace-overview-page',
  imports: [RouterLink],
  template: `
    <section class="route-panel">
      <h2>Starter route map</h2>
      <p>
        The route tree now reflects the feature model more directly. Request list, detail, and edit screens
        share one branch, which makes navigation and ownership easier to explain.
      </p>

      <div class="route-card-grid">
        <article class="task-card">
          <h3>Current route hierarchy</h3>
          <ul class="route-list">
            <li><code>/overview</code></li>
            <li><code>/requests</code></li>
            <li><code>/requests/:requestId</code></li>
            <li><code>/requests/:requestId/edit</code></li>
          </ul>
        </article>

        <article class="task-card">
          <h3>What improved</h3>
          <p>
            Detail and edit routes now sit beside the list route in one branch, so the URL structure matches
            the request feature instead of the implementation history.
          </p>
          <a routerLink="/requests" class="inline-link">Open the request list</a>
        </article>
      </div>
    </section>
  `,
})
export class WorkspaceOverviewPageComponent {}