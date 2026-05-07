import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { WorkflowRequest } from './workflow-request.model';

@Component({
  selector: 'app-request-edit-page',
  imports: [RouterLink],
  template: `
    <section class="route-panel">
      @if (!request()) {
        <article class="task-empty">The resolver ran before activation, but there is no matching request for this edit route.</article>
      } @else {
        <div class="detail-header">
          <div>
            <p class="eyebrow">Guarded edit route</p>
            <h2>{{ request()!.title }}</h2>
          </div>
          <a class="inline-link" [routerLink]="['/requests', request()!.id]">Back to detail</a>
        </div>

        <article class="task-card">
          <h3>Editable request summary</h3>
          <p>{{ request()!.summary }}</p>
          <p><strong>Next step:</strong> {{ request()!.nextStep }}</p>
          <p><strong>Route note:</strong> The guard handled edit access before this component rendered.</p>
        </article>
      }
    </section>
  `,
})
export class RequestEditPageComponent {
  private readonly route = inject(ActivatedRoute);

  protected readonly request = toSignal(
    this.route.data.pipe(map((data) => data['request'] as WorkflowRequest | undefined)),
    { initialValue: undefined },
  );
}