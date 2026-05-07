import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OperationsWorkspaceService } from './operations-workspace.service';

@Component({
  selector: 'app-request-edit-page',
  imports: [RouterLink],
  template: `
    <section class="route-panel">
      @if (!request()) {
        <article class="task-empty">The edit screen loaded, but the request record could not be found from this route param.</article>
      } @else if (!coordinatorAccess()) {
        <article class="task-empty">
          <h2>Edit access denied</h2>
          <p>
            In the starter, the route still activates and the component decides that access should be blocked.
            That means navigation and access control are owned in different places.
          </p>
          <a class="inline-link" [routerLink]="['/request', request()!.id]">Return to the detail route</a>
        </article>
      } @else {
        <div class="detail-header">
          <div>
            <p class="eyebrow">Edit route</p>
            <h2>{{ request()!.title }}</h2>
          </div>
          <a class="inline-link" [routerLink]="['/request', request()!.id]">Back to detail</a>
        </div>

        <article class="task-card">
          <h3>Editable request summary</h3>
          <p>{{ request()!.summary }}</p>
          <p><strong>Next step:</strong> {{ request()!.nextStep }}</p>
        </article>
      }
    </section>
  `,
})
export class RequestEditPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly workspace = inject(OperationsWorkspaceService);

  protected readonly coordinatorAccess = this.workspace.coordinatorAccess;
  protected readonly request = () => {
    const requestId = Number(this.route.snapshot.paramMap.get('requestId'));
    return this.workspace.getRequestById(requestId);
  };
}