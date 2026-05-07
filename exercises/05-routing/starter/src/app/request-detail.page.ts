import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OperationsWorkspaceService } from './operations-workspace.service';

@Component({
  selector: 'app-request-detail-page',
  imports: [RouterLink],
  template: `
    <section class="route-panel">
      @if (request(); as currentRequest) {
        <div class="detail-header">
          <div>
            <p class="eyebrow">Flat detail route</p>
            <h2>{{ currentRequest.title }}</h2>
          </div>
          <a class="inline-link" [routerLink]="['/edit', currentRequest.id]">Go to the edit route</a>
        </div>

        <dl class="detail-meta">
          <div>
            <dt>Owner</dt>
            <dd>{{ currentRequest.owner }}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{{ currentRequest.status }}</dd>
          </div>
        </dl>

        <p>{{ currentRequest.summary }}</p>
        <p><strong>Next step:</strong> {{ currentRequest.nextStep }}</p>
      } @else {
        <article class="task-empty">This request was loaded from the route param inside the component, but no matching record exists.</article>
      }
    </section>
  `,
})
export class RequestDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly workspace = inject(OperationsWorkspaceService);

  protected readonly request = () => {
    const requestId = Number(this.route.snapshot.paramMap.get('requestId'));
    return this.workspace.getRequestById(requestId);
  };
}