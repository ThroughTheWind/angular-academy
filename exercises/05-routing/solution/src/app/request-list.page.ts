import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OperationsWorkspaceService } from './operations-workspace.service';

@Component({
  selector: 'app-request-list-page',
  imports: [RouterLink],
  template: `
    <section class="route-panel">
      <h2>Request routes</h2>
      <p>The list now links into one nested request branch, so related navigation paths stay grouped together.</p>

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
              <a class="inline-link" [routerLink]="['/requests', request.id]">Detail route</a>
              <a class="inline-link" [routerLink]="['/requests', request.id, 'edit']">Edit route</a>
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