import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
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
  imports: [ReactiveFormsModule, RequestPreviewComponent],
  styleUrl: './app.scss',
  template: `
    <main class="exercise-shell">
      <header class="exercise-header">
        <p class="eyebrow">Angular Academy solution</p>
        <h1>Release request studio</h1>
        <p class="intro">
          The feature now uses a form model that matches its real complexity. Cross-field rules,
          conditional validators, and submission state each have a clearer owner without changing
          what the user can actually do on the screen.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Why this form split works</h2>
          <ol>
            <li>The reactive form reflects the feature's real control model.</li>
            <li>Conditional validators now live beside the controls they affect.</li>
            <li>Cross-field validation is explicit instead of being implied through template checks.</li>
            <li>The component still owns submission feedback and server-failure messaging.</li>
          </ol>
        </aside>

        <section class="workspace-panel" aria-label="Release request studio">
          <div class="workspace-grid">
            <form class="request-form" [formGroup]="requestForm" (ngSubmit)="submitRequest()">
              <div class="field-grid">
                <label class="field-group field-group--wide">
                  <span>Request name</span>
                  <input type="text" formControlName="requestName" />
                  @if ((submittedAttempt || requestForm.controls.requestName.touched) && requestForm.controls.requestName.invalid) {
                    <small class="form-error">Use at least 6 characters so the request is clearly named.</small>
                  }
                </label>

                <label class="field-group">
                  <span>Request type</span>
                  <select formControlName="requestType">
                    @for (type of requestTypes; track type) {
                      <option [value]="type">{{ requestTypeLabels[type] }}</option>
                    }
                  </select>
                </label>

                <label class="field-group">
                  <span>Owner</span>
                  <select formControlName="owner">
                    @for (owner of owners; track owner) {
                      <option [value]="owner">{{ ownerLabels[owner] }}</option>
                    }
                  </select>
                </label>

                <label class="field-group">
                  <span>Start date</span>
                  <input type="date" formControlName="startDate" />
                  @if ((submittedAttempt || requestForm.controls.startDate.touched) && requestForm.controls.startDate.invalid) {
                    <small class="form-error">Choose when this request window begins.</small>
                  }
                </label>

                <label class="field-group">
                  <span>End date</span>
                  <input type="date" formControlName="endDate" />
                  @if ((submittedAttempt || requestForm.controls.endDate.touched) && requestForm.controls.endDate.invalid) {
                    <small class="form-error">Choose when this request window ends.</small>
                  }
                </label>

                @if (dateRangeInvalid && (submittedAttempt || requestForm.controls.endDate.touched)) {
                  <p class="form-error field-group--wide">The end date must be on or after the start date.</p>
                }

                <label class="field-group field-group--wide checkbox-row">
                  <input type="checkbox" formControlName="requiresApproval" />
                  <span>This request needs an approval path before it can be scheduled.</span>
                </label>

                @if (requestForm.controls.requiresApproval.value) {
                  <label class="field-group">
                    <span>Approval channel</span>
                    <select formControlName="approvalChannel">
                      <option value="">Choose a channel</option>
                      @for (channel of approvalChannels; track channel) {
                        <option [value]="channel">{{ approvalChannelLabels[channel] }}</option>
                      }
                    </select>
                    @if ((submittedAttempt || requestForm.controls.approvalChannel.touched) && requestForm.controls.approvalChannel.invalid) {
                      <small class="form-error">Choose how this request will be approved.</small>
                    }
                  </label>
                }

                @if (requestForm.controls.requestType.value === 'incident') {
                  <label class="field-group">
                    <span>Incident commander</span>
                    <input type="text" formControlName="incidentCommander" />
                    @if ((submittedAttempt || requestForm.controls.incidentCommander.touched) && requestForm.controls.incidentCommander.invalid) {
                      <small class="form-error">Incidents need a named escalation owner.</small>
                    }
                  </label>
                }

                <label class="field-group field-group--wide">
                  <span>Impact summary</span>
                  <textarea rows="4" formControlName="impactSummary"></textarea>
                  @if ((submittedAttempt || requestForm.controls.impactSummary.touched) && requestForm.controls.impactSummary.invalid) {
                    <small class="form-error">Summarize the user or system impact in at least 20 characters.</small>
                  }
                </label>

                @if (requestForm.controls.requestType.value === 'maintenance') {
                  <label class="field-group field-group--wide">
                    <span>Rollback plan</span>
                    <textarea rows="3" formControlName="rollbackPlan"></textarea>
                    @if ((submittedAttempt || requestForm.controls.rollbackPlan.touched) && requestForm.controls.rollbackPlan.invalid) {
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
                <button type="button" class="ghost-action" (click)="resetDraft()">Reset</button>
                <button type="submit" class="task-action" [disabled]="isSubmitting">
                  {{ isSubmitting ? 'Submitting request...' : 'Submit request' }}
                </button>
              </div>
            </form>

            <app-request-preview
              [draft]="draftPreview"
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
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly gateway = inject(ChangeRequestGateway);

  protected readonly requestTypes = requestTypes;
  protected readonly requestTypeLabels = requestTypeLabels;
  protected readonly owners = owners;
  protected readonly ownerLabels = ownerLabels;
  protected readonly approvalChannels = approvalChannels;
  protected readonly approvalChannelLabels = approvalChannelLabels;
  protected readonly requestForm = this.formBuilder.group(
    {
      requestName: [emptyChangeRequestDraft.requestName, [Validators.required, Validators.minLength(6)]],
      requestType: [emptyChangeRequestDraft.requestType, Validators.required],
      owner: [emptyChangeRequestDraft.owner, Validators.required],
      startDate: [emptyChangeRequestDraft.startDate, Validators.required],
      endDate: [emptyChangeRequestDraft.endDate, Validators.required],
      requiresApproval: [emptyChangeRequestDraft.requiresApproval],
      approvalChannel: [emptyChangeRequestDraft.approvalChannel],
      incidentCommander: [emptyChangeRequestDraft.incidentCommander],
      impactSummary: [emptyChangeRequestDraft.impactSummary, [Validators.required, Validators.minLength(20)]],
      rollbackPlan: [emptyChangeRequestDraft.rollbackPlan],
    },
    {
      validators: [dateRangeValidator],
    },
  );
  protected submittedAttempt = false;
  protected isSubmitting = false;
  protected submissionError = '';
  protected confirmationId = '';

  constructor() {
    this.requestForm.controls.requestType.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.syncConditionalValidators();
    });

    this.requestForm.controls.requiresApproval.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.syncConditionalValidators();
    });

    this.syncConditionalValidators();
  }

  protected get draftPreview(): ChangeRequestDraft {
    return this.requestForm.getRawValue();
  }

  protected get dateRangeInvalid(): boolean {
    return this.requestForm.hasError('dateRange');
  }

  protected async submitRequest(): Promise<void> {
    this.submittedAttempt = true;

    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submissionError = '';
    this.confirmationId = '';

    try {
      const result = await this.gateway.submitRequest(this.requestForm.getRawValue());
      this.confirmationId = result.confirmationId;
    } catch (error) {
      this.submissionError = error instanceof Error ? error.message : 'Unable to submit this request right now.';
    } finally {
      this.isSubmitting = false;
    }
  }

  protected resetDraft(): void {
    this.requestForm.reset(emptyChangeRequestDraft);
    this.syncConditionalValidators();
    this.submittedAttempt = false;
    this.submissionError = '';
    this.confirmationId = '';
  }

  private syncConditionalValidators(): void {
    const requiresApproval = this.requestForm.controls.requiresApproval.value;
    const requestType = this.requestForm.controls.requestType.value;

    this.requestForm.controls.approvalChannel.setValidators(requiresApproval ? [Validators.required] : []);
    this.requestForm.controls.incidentCommander.setValidators(requestType === 'incident' ? [Validators.required] : []);
    this.requestForm.controls.rollbackPlan.setValidators(
      requestType === 'maintenance' ? [Validators.required, Validators.minLength(12)] : [],
    );

    if (!requiresApproval) {
      this.requestForm.controls.approvalChannel.setValue('', { emitEvent: false });
    }

    if (requestType !== 'incident') {
      this.requestForm.controls.incidentCommander.setValue('', { emitEvent: false });
    }

    if (requestType !== 'maintenance') {
      this.requestForm.controls.rollbackPlan.setValue('', { emitEvent: false });
    }

    this.requestForm.controls.approvalChannel.updateValueAndValidity({ emitEvent: false });
    this.requestForm.controls.incidentCommander.updateValueAndValidity({ emitEvent: false });
    this.requestForm.controls.rollbackPlan.updateValueAndValidity({ emitEvent: false });
  }
}

function dateRangeValidator(control: AbstractControl): ValidationErrors | null {
  const startDate = control.get('startDate')?.value as string | undefined;
  const endDate = control.get('endDate')?.value as string | undefined;

  if (!startDate || !endDate) {
    return null;
  }

  return endDate < startDate ? { dateRange: true } : null;
}
