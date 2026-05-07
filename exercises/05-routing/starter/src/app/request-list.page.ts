import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OperationsWorkspaceService } from './operations-workspace.service';

@Component({
  selector: 'app-request-list-page',
  imports: [RouterLink],
  template: `
    <section class="route-panel">
      <h2>Request routes</h2>
      <p>The starter keeps detail and edit screens on separate top-level paths, so feature ownership is easy to lose.</p>

      <div class="task-grid">
        @for (request of requests(); track request.id) {
          <article class="task-card">
            <div class="task-card__meta">
              <span class="task-tag">{{ request.owner }}</span>
              <span class="task-status">{{ request.status }}</span>
            </div>

            <h3>{{ request.title }}</h3>
            <p>{{ request.summary }}</p>

            <div class="task-card__footer">
              <a class="inline-link" [routerLink]="['/request', request.id]">Detail route</a>
              <a class="inline-link" [routerLink]="['/edit', request.id]">Edit route</a>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class RequestListPageComponent {
  private readonly workspace = inject(OperationsWorkspaceService);

  protected readonly requests = this.workspace.requests;
}