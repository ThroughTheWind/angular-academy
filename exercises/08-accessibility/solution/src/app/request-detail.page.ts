import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { environmentLabels, WorkflowRequest } from './workflow-request.model';
import { RequestRiskLabelPipe } from './request-risk-label.pipe';
import { WorkflowRequestStore } from './workflow-request.store';

@Component({
  selector: 'app-request-detail-page',
  imports: [DatePipe, RequestRiskLabelPipe, RouterLink, TitleCasePipe],
  template: `
    <section class="panel">
      @if (store.error()) {
        <article class="empty-state" role="alert">{{ store.error() }}</article>
      } @else if (!request()) {
        <article class="empty-state" role="alert">This route does not match an existing request.</article>
      } @else {
        <div class="section-heading">
          <div>
            <p class="eyebrow">Request detail</p>
            <h2>{{ request()!.title }}</h2>
            <p>{{ request()!.summary }}</p>
          </div>

          <div class="action-row">
            <a class="secondary-link" routerLink="/requests">Back to workspace</a>

            @if (store.coordinatorAccess()) {
              <a
                class="action-link"
                [routerLink]="['/requests', request()!.id, 'edit']"
                [attr.aria-label]="'Edit ' + request()!.title + ' request'"
              >
                Edit request
              </a>
            } @else {
              <span class="inline-warning" role="status">
                The edit route is guarded until coordinator access is enabled.
              </span>
            }
          </div>
        </div>

        <div class="detail-grid">
          <article class="request-card">
            <h3>Operational context</h3>

            <dl class="info-list">
              <dt>Owner</dt>
              <dd>{{ request()!.owner }}</dd>

              <dt>Environment</dt>
              <dd>{{ environmentLabels[request()!.environment] }}</dd>

              <dt>Status</dt>
              <dd>{{ request()!.status | titlecase }}</dd>

              <dt>Risk</dt>
              <dd>{{ request()!.risk | riskLabel }}</dd>

              <dt>Scheduled</dt>
              <dd>{{ request()!.scheduledDate ? (request()!.scheduledDate | date: 'MMM d, y') : 'Not scheduled yet' }}</dd>

              <dt>Updated</dt>
              <dd>{{ request()!.updatedAt | date: 'MMM d, y, HH:mm' }}</dd>
            </dl>
          </article>

          <article class="request-card">
            <h3>Execution notes</h3>
            <ul class="stack">
              <li>
                <strong>Coordinator review:</strong>
                {{ request()!.requiresCoordinator ? 'Required before release.' : 'Not required for this change.' }}
              </li>
              <li><strong>Rollback plan:</strong> {{ request()!.rollbackPlan || 'No rollback plan recorded.' }}</li>
              <li><strong>Route ownership:</strong> the record was resolved before the page rendered.</li>
            </ul>

            <div class="action-row">
              <button type="button" class="danger-button" (click)="deleteRequest()">Delete request</button>
            </div>
          </article>
        </div>
      }
    </section>
  `,
})
export class RequestDetailPageComponent {
  protected readonly request = input<WorkflowRequest | undefined>();
  protected readonly store = inject(WorkflowRequestStore);
  protected readonly environmentLabels = environmentLabels;

  private readonly router = inject(Router);

  protected deleteRequest(): void {
    const request = this.request();

    if (!request) {
      return;
    }

    this.store.deleteRequest(request.id);
    void this.router.navigate(['/requests']);
  }
}