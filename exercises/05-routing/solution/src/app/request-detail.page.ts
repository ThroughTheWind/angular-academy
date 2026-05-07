import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { WorkflowRequest } from './workflow-request.model';

@Component({
  selector: 'app-request-detail-page',
  imports: [RouterLink],
  template: `
    <section class="route-panel">
      @if (request(); as currentRequest) {
        <div class="detail-header">
          <div>
            <p class="eyebrow">Resolved detail route</p>
            <h2>{{ currentRequest.title }}</h2>
          </div>
          <a class="inline-link" [routerLink]="['/requests', currentRequest.id, 'edit']">Go to the edit route</a>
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
        <article class="task-empty">The resolver could not find a matching request for this route.</article>
      }
    </section>
  `,
})
export class RequestDetailPageComponent {
  private readonly route = inject(ActivatedRoute);

  protected readonly request = toSignal(
    this.route.data.pipe(map((data) => data['request'] as WorkflowRequest | undefined)),
    { initialValue: undefined },
  );
}