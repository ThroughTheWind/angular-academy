import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environmentLabels } from './workflow-request.model';
import { RequestRiskLabelPipe } from './request-risk-label.pipe';
import { WorkflowRequestStore } from './workflow-request.store';

@Component({
  selector: 'app-request-list-page',
  imports: [DatePipe, RequestRiskLabelPipe, RouterLink, TitleCasePipe],
  template: `
    <section class="panel">
      <div class="section-heading">
        <div>
          <p class="eyebrow">CRUD workspace</p>
          <h2>Release requests</h2>
          <p>
            The workspace keeps create, read, update, and delete close to the same feature branch,
            so the route tree stays aligned with how the learner reasons about the workflow.
          </p>
        </div>

        <a class="action-link" routerLink="/requests/new">Create request</a>
      </div>

      @if (store.loading()) {
        <article class="empty-state" role="status" aria-live="polite">Fetching the request catalog.</article>
      } @else if (store.error()) {
        <article class="empty-state" role="alert">{{ store.error() }}</article>
      } @else {
        <div class="request-grid">
          @for (request of store.requests(); track request.id) {
            <article class="request-card">
              <div class="card-top">
                <div>
                  <p class="eyebrow">{{ environmentLabels[request.environment] }}</p>
                  <h3>{{ request.title }}</h3>
                </div>

                <span class="status-pill status-{{ request.status }}">{{ request.status | titlecase }}</span>
              </div>

              <p>{{ request.summary }}</p>

              <div class="pill-row">
                <span class="risk-pill risk-{{ request.risk }}">{{ request.risk | riskLabel }}</span>

                @if (request.requiresCoordinator) {
                  <span class="tag-pill">Coordinator review</span>
                }
              </div>

              <div class="meta-row">
                <span>Owner: {{ request.owner }}</span>
                <span>Updated {{ request.updatedAt | date: 'MMM d, y' }}</span>
              </div>

              <div class="action-row">
                <a
                  class="secondary-link"
                  [routerLink]="['/requests', request.id]"
                  [attr.aria-label]="'View ' + request.title + ' request'"
                >
                  View
                </a>

                @if (store.coordinatorAccess()) {
                  <a
                    class="action-link"
                    [routerLink]="['/requests', request.id, 'edit']"
                    [attr.aria-label]="'Edit ' + request.title + ' request'"
                  >
                    Edit
                  </a>
                } @else {
                  <span class="inline-warning" role="status">Coordinator access is required for the edit route.</span>
                }
              </div>
            </article>
          } @empty {
            <article class="empty-state" role="status" aria-live="polite">
              No requests are available yet. Create the first one from this screen.
            </article>
          }
        </div>
      }
    </section>
  `,
})
export class RequestListPageComponent {
  protected readonly store = inject(WorkflowRequestStore);
  protected readonly environmentLabels = environmentLabels;
}