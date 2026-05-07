import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import {
  approvalChannelLabels,
  approvalChannels,
  ChangeRequestDraft,
  emptyChangeRequestDraft,
  ownerLabels,
  owners,
  requestTypeLabels,
  requestTypes,
} from './change-request.model';
import { ChangeRequestGateway } from './change-request.gateway';
import { RequestPreviewComponent } from './request-preview';

@Component({
  selector: 'app-root',
  imports: [FormsModule, RequestPreviewComponent],
  styleUrl: './app.scss',
  template: `
    <main class="exercise-shell">
      <header class="exercise-header">
        <p class="eyebrow">Angular Academy exercise starter</p>
        <h1>Release request studio</h1>
        <p class="intro">
          This form works, but the feature has outgrown the initial setup. Conditional fields,
          cross-field validation, and submission state all compete for attention in one template-driven
          component.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Your refactor target</h2>
          <ol>
            <li>Choose a form model that matches the feature's conditional rules.</li>
            <li>Make cross-field and conditional validation easier to review.</li>
            <li>Keep submit state and server-failure messaging in the component.</li>
            <li>Preserve the same visible feature and preview surface.</li>
          </ol>
        </aside>

        <section class="workspace-panel" aria-label="Release request studio">
          <div class="workspace-grid">
            <form class="request-form" #requestForm="ngForm" (ngSubmit)="submitRequest(requestForm)">
              <div class="field-grid">
                <label class="field-group field-group--wide">
                  <span>Request name</span>
                  <input
                    type="text"
                    name="requestName"
                    minlength="6"
                    required
                    [(ngModel)]="draft.requestName"
                    #requestName="ngModel"
                  />
                  @if ((requestName.touched || requestForm.submitted) && requestName.invalid) {
                    <small class="form-error">Use at least 6 characters so the request is clearly named.</small>
                  }
                </label>

                <label class="field-group">
                  <span>Request type</span>
                  <select name="requestType" [(ngModel)]="draft.requestType">
                    @for (type of requestTypes; track type) {
                      <option [value]="type">{{ requestTypeLabels[type] }}</option>
                    }
                  </select>
                </label>

                <label class="field-group">
                  <span>Owner</span>
                  <select name="owner" [(ngModel)]="draft.owner">
                    @for (owner of owners; track owner) {
                      <option [value]="owner">{{ ownerLabels[owner] }}</option>
                    }
                  </select>
                </label>

                <label class="field-group">
                  <span>Start date</span>
                  <input type="date" name="startDate" required [(ngModel)]="draft.startDate" #startDate="ngModel" />
                  @if ((startDate.touched || requestForm.submitted) && startDate.invalid) {
                    <small class="form-error">Choose when this request window begins.</small>
                  }
                </label>

                <label class="field-group">
                  <span>End date</span>
                  <input type="date" name="endDate" required [(ngModel)]="draft.endDate" #endDate="ngModel" />
                  @if ((endDate.touched || requestForm.submitted) && endDate.invalid) {
                    <small class="form-error">Choose when this request window ends.</small>
                  }
                </label>

                @if (dateRangeInvalid && (requestForm.submitted || endDate.touched)) {
                  <p class="form-error field-group--wide">The end date must be on or after the start date.</p>
                }

                <label class="field-group field-group--wide checkbox-row">
                  <input type="checkbox" name="requiresApproval" [(ngModel)]="draft.requiresApproval" />
                  <span>This request needs an approval path before it can be scheduled.</span>
                </label>

                @if (draft.requiresApproval) {
                  <label class="field-group">
                    <span>Approval channel</span>
                    <select name="approvalChannel" [(ngModel)]="draft.approvalChannel">
                      <option value="">Choose a channel</option>
                      @for (channel of approvalChannels; track channel) {
                        <option [value]="channel">{{ approvalChannelLabels[channel] }}</option>
                      }
                    </select>
                    @if (approvalMissing && requestForm.submitted) {
                      <small class="form-error">Choose how this request will be approved.</small>
                    }
                  </label>
                }

                @if (draft.requestType === 'incident') {
                  <label class="field-group">
                    <span>Incident commander</span>
                    <input type="text" name="incidentCommander" [(ngModel)]="draft.incidentCommander" />
                    @if (incidentCommanderMissing && requestForm.submitted) {
                      <small class="form-error">Incidents need a named escalation owner.</small>
                    }
                  </label>
                }

                <label class="field-group field-group--wide">
                  <span>Impact summary</span>
                  <textarea
                    name="impactSummary"
                    rows="4"
                    required
                    minlength="20"
                    [(ngModel)]="draft.impactSummary"
                    #impactSummary="ngModel"
                  ></textarea>
                  @if ((impactSummary.touched || requestForm.submitted) && impactSummary.invalid) {
                    <small class="form-error">Summarize the user or system impact in at least 20 characters.</small>
                  }
                </label>

                @if (draft.requestType === 'maintenance') {
                  <label class="field-group field-group--wide">
                    <span>Rollback plan</span>
                    <textarea name="rollbackPlan" rows="3" [(ngModel)]="draft.rollbackPlan"></textarea>
                    @if (rollbackPlanMissing && requestForm.submitted) {
                      <small class="form-error">Maintenance requests need a rollback plan with some detail.</small>
                    }
                  </label>
                }
              </div>

              @if (submissionError) {
                <article class="status-banner status-banner--error">{{ submissionError }}</article>
              }

              @if (confirmationId) {
                <article class="status-banner status-banner--success">
                  Saved as {{ confirmationId }}. This confirmation is intentionally separate from field validation.
                </article>
              }

              <div class="submit-row">
                <button type="button" class="ghost-action" (click)="resetDraft(requestForm)">Reset</button>
                <button type="submit" class="task-action" [disabled]="isSubmitting">
                  {{ isSubmitting ? 'Submitting request...' : 'Submit request' }}
                </button>
              </div>
            </form>

            <app-request-preview
              [draft]="draft"
              [isSubmitting]="isSubmitting"
              [confirmationId]="confirmationId"
              [submissionError]="submissionError"
            />
          </div>
        </section>
      </section>
    </main>
  `,
})
export class App {
  private readonly gateway = inject(ChangeRequestGateway);

  protected readonly requestTypes = requestTypes;
  protected readonly requestTypeLabels = requestTypeLabels;
  protected readonly owners = owners;
  protected readonly ownerLabels = ownerLabels;
  protected readonly approvalChannels = approvalChannels;
  protected readonly approvalChannelLabels = approvalChannelLabels;
  protected draft: ChangeRequestDraft = { ...emptyChangeRequestDraft };
  protected isSubmitting = false;
  protected submissionError = '';
  protected confirmationId = '';

  protected get dateRangeInvalid(): boolean {
    return Boolean(this.draft.startDate && this.draft.endDate && this.draft.endDate < this.draft.startDate);
  }

  protected get approvalMissing(): boolean {
    return this.draft.requiresApproval && !this.draft.approvalChannel;
  }

  protected get incidentCommanderMissing(): boolean {
    return this.draft.requestType === 'incident' && !this.draft.incidentCommander.trim();
  }

  protected get rollbackPlanMissing(): boolean {
    return this.draft.requestType === 'maintenance' && this.draft.rollbackPlan.trim().length < 12;
  }

  protected async submitRequest(form: NgForm): Promise<void> {
    if (form.invalid || this.dateRangeInvalid || this.approvalMissing || this.incidentCommanderMissing || this.rollbackPlanMissing) {
      form.control.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submissionError = '';
    this.confirmationId = '';

    try {
      const result = await this.gateway.submitRequest(this.draft);
      this.confirmationId = result.confirmationId;
    } catch (error) {
      this.submissionError = error instanceof Error ? error.message : 'Unable to submit this request right now.';
    } finally {
      this.isSubmitting = false;
    }
  }

  protected resetDraft(form: NgForm): void {
    this.draft = { ...emptyChangeRequestDraft };
    this.submissionError = '';
    this.confirmationId = '';
    form.resetForm(this.draft);
  }
}
