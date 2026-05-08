import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RequestRiskLabelPipe } from './request-risk-label.pipe';
import { WorkflowRequestStore } from './workflow-request.store';

@Component({
  selector: 'app-overview-page',
  imports: [DatePipe, RequestRiskLabelPipe, RouterLink, TitleCasePipe],
  template: `
    <section class="panel">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Checkpoint overview</p>
          <h2>One feature, four Angular decisions</h2>
          <p>
            The app stays small on purpose. The learner still has to choose where HTTP data ends,
            where injected state begins, how the request form scales, and which navigation concerns
            should live in the router instead of the page component.
          </p>
        </div>

        <a class="action-link" routerLink="/requests">Open the request workspace</a>
      </div>

      @if (store.loading()) {
        <article class="empty-state" role="status" aria-live="polite">
          Loading the request workspace from its HTTP seed data.
        </article>
      } @else if (store.error()) {
        <article class="empty-state" role="alert">{{ store.error() }}</article>
      } @else {
        <div class="metric-grid">
          <article class="metric-card">
            <p class="eyebrow">Total</p>
            <strong>{{ summary().total }}</strong>
            <span>requests currently tracked</span>
          </article>

          <article class="metric-card">
            <p class="eyebrow">Scheduled</p>
            <strong>{{ summary().scheduled }}</strong>
            <span>ready for a release window</span>
          </article>

          <article class="metric-card">
            <p class="eyebrow">Coordinator</p>
            <strong>{{ summary().coordinatorOwned }}</strong>
            <span>require elevated review</span>
          </article>

          <article class="metric-card">
            <p class="eyebrow">High risk</p>
            <strong>{{ summary().highRisk }}</strong>
            <span>need explicit rollback planning</span>
          </article>
        </div>

        <div class="detail-grid">
          <article class="request-card">
            <h3>Recent requests</h3>

            @for (request of featuredRequests(); track request.id) {
              <div class="meta-row">
                <div>
                  <strong>{{ request.title }}</strong>
                  <div>{{ request.status | titlecase }} · {{ request.risk | riskLabel }}</div>
                </div>

                <span>Updated {{ request.updatedAt | date: 'MMM d' }}</span>
              </div>
            }
          </article>

          <article class="request-card">
            <h3>Checkpoint decisions</h3>
            <ul class="stack">
              <li><strong>DI:</strong> one injected store owns request state and mutations.</li>
              <li><strong>HTTP:</strong> seed data is fetched once and mapped into feature state.</li>
              <li><strong>Forms:</strong> the editor changes validation rules as request state changes.</li>
              <li><strong>Routing:</strong> detail and edit screens use a resolver and a guard.</li>
            </ul>
          </article>
        </div>
      }
    </section>
  `,
})
export class OverviewPageComponent {
  protected readonly store = inject(WorkflowRequestStore);
  protected readonly summary = this.store.summary;
  protected readonly featuredRequests = computed(() => this.store.requests().slice(0, 3));
}