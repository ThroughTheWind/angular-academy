import { TitleCasePipe } from '@angular/common';
import { Component, ElementRef, effect, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { merge } from 'rxjs';
import {
  environmentLabels,
  environmentOptions,
  riskOptions,
  statusOptions,
  WorkflowEnvironment,
  WorkflowRequest,
  WorkflowRequestDraft,
  WorkflowRequestRisk,
  WorkflowRequestStatus,
} from './workflow-request.model';
import { WorkflowRequestStore } from './workflow-request.store';

type RequestEditorMode = 'create' | 'edit';

@Component({
  selector: 'app-request-editor-page',
  imports: [ReactiveFormsModule, RouterLink, TitleCasePipe],
  template: `
    <section class="panel">
      @if (mode() === 'edit' && !request()) {
        <article class="empty-state">This edit route no longer matches an existing request.</article>
      } @else {
        <div class="section-heading">
          <div>
            <p class="eyebrow">Reactive editor</p>
            <h2>{{ mode() === 'edit' ? 'Edit release request' : 'Create release request' }}</h2>
            <p>
              The editor keeps conditional validation close to the form model. Scheduled or high-risk
              changes demand more structure before the request can be saved.
            </p>
          </div>

          <a class="secondary-link" routerLink="/requests">Back to workspace</a>
        </div>

        <form class="form-grid" [formGroup]="form" (ngSubmit)="submitRequest()">
          <label class="field field--wide">
            <span>Request title</span>
            <input type="text" formControlName="title" placeholder="Example: Payments retry window" />
            @if (form.controls.title.invalid && form.controls.title.touched) {
              <span class="helper error-text">Give the request a short title with at least five characters.</span>
            }
          </label>

          <label class="field">
            <span>Owner</span>
            <input type="text" formControlName="owner" placeholder="Example: Nadia Ross" />
            @if (form.controls.owner.invalid && form.controls.owner.touched) {
              <span class="helper error-text">Each request should name a single accountable owner.</span>
            }
          </label>

          <label class="field">
            <span>Environment</span>
            <select formControlName="environment">
              @for (environment of environmentOptions; track environment) {
                <option [value]="environment">{{ environmentLabels[environment] }}</option>
              }
            </select>
          </label>

          <label class="field field--wide">
            <span>Summary</span>
            <textarea formControlName="summary" placeholder="Describe the change and its intended operational outcome."></textarea>
            @if (form.controls.summary.invalid && form.controls.summary.touched) {
              <span class="helper error-text">The summary should explain the change in at least twenty characters.</span>
            }
          </label>

          <label class="field">
            <span>Status</span>
            <select formControlName="status">
              @for (status of statusOptions; track status) {
                <option [value]="status">{{ status | titlecase }}</option>
              }
            </select>
          </label>

          <label class="field">
            <span>Risk</span>
            <select formControlName="risk">
              @for (risk of riskOptions; track risk) {
                <option [value]="risk">{{ risk | titlecase }}</option>
              }
            </select>
          </label>

          @if (needsSchedule()) {
            <label class="field">
              <span>Scheduled date</span>
              <input type="date" formControlName="scheduledDate" />
              @if (form.controls.scheduledDate.invalid && form.controls.scheduledDate.touched) {
                <span class="helper error-text">Scheduled or released requests need a release date.</span>
              }
            </label>
          }

          <label class="checkbox-row field--wide">
            <input type="checkbox" formControlName="requiresCoordinator" />
            <span>Require coordinator review before the change can move into an operational release window.</span>
          </label>

          @if (needsRollbackPlan()) {
            <label class="field field--wide">
              <span>Rollback plan</span>
              <textarea formControlName="rollbackPlan" placeholder="Describe how the team would back the change out safely."></textarea>
              @if (form.controls.rollbackPlan.invalid && form.controls.rollbackPlan.touched) {
                <span class="helper error-text">High-risk and scheduled requests must include a rollback plan.</span>
              }
            </label>
          }

          @if (saveError()) {
            <p class="inline-warning" role="alert">{{ saveError() }}</p>
          }

          <div class="action-row">
            <a class="secondary-link" routerLink="/requests">Cancel</a>
            <button class="primary-button" type="submit">{{ mode() === 'edit' ? 'Save changes' : 'Create request' }}</button>
          </div>
        </form>
      }
    </section>
  `,
})
export class RequestEditorPageComponent {
  protected readonly mode = input<RequestEditorMode>('create');
  protected readonly request = input<WorkflowRequest | undefined>();
  protected readonly environmentLabels = environmentLabels;
  protected readonly environmentOptions = environmentOptions;
  protected readonly statusOptions = statusOptions;
  protected readonly riskOptions = riskOptions;
  protected readonly saveError = signal<string | null>(null);

  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router);
  private readonly requestStore = inject(WorkflowRequestStore);

  protected readonly form = this.formBuilder.group({
    title: this.formBuilder.control('', [Validators.required, Validators.minLength(5)]),
    owner: this.formBuilder.control('', [Validators.required]),
    environment: this.formBuilder.control<WorkflowEnvironment>('customer-app', [Validators.required]),
    summary: this.formBuilder.control('', [Validators.required, Validators.minLength(20)]),
    status: this.formBuilder.control<WorkflowRequestStatus>('draft', [Validators.required]),
    risk: this.formBuilder.control<WorkflowRequestRisk>('medium', [Validators.required]),
    scheduledDate: this.formBuilder.control(''),
    requiresCoordinator: this.formBuilder.control(false),
    rollbackPlan: this.formBuilder.control(''),
  });

  constructor() {
    effect(() => {
      const mode = this.mode();
      const request = this.request();

      if (mode === 'edit' && request) {
        this.form.reset(this.toFormValue(request), { emitEvent: false });
      }

      if (mode === 'create') {
        this.form.reset(this.emptyFormValue(), { emitEvent: false });
      }

      this.syncConditionalValidators();
      this.saveError.set(null);
    });

    merge(this.form.controls.status.valueChanges, this.form.controls.risk.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.syncConditionalValidators());
  }

  protected needsSchedule(): boolean {
    return this.form.controls.status.value !== 'draft';
  }

  protected needsRollbackPlan(): boolean {
    const status = this.form.controls.status.value;
    const risk = this.form.controls.risk.value;

    return risk === 'high' || status === 'scheduled' || status === 'released';
  }

  protected submitRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.saveError.set('Review the required fields before saving this request.');
      this.focusFirstInvalidControl();
      return;
    }

    this.saveError.set(null);

    const draft = this.toDraft();
    const currentRequest = this.request();

    const savedRequest =
      this.mode() === 'edit' && currentRequest
        ? this.requestStore.updateRequest(currentRequest.id, draft)
        : this.requestStore.createRequest(draft);

    if (!savedRequest) {
      this.saveError.set('This request could not be saved because the record is no longer available.');
      return;
    }

    void this.router.navigate(['/requests', savedRequest.id]);
  }

  private syncConditionalValidators(): void {
    const scheduledDateControl = this.form.controls.scheduledDate;
    const rollbackPlanControl = this.form.controls.rollbackPlan;

    scheduledDateControl.setValidators(this.needsSchedule() ? [Validators.required] : []);
    rollbackPlanControl.setValidators(this.needsRollbackPlan() ? [Validators.required, Validators.minLength(16)] : []);

    if (!this.needsSchedule()) {
      scheduledDateControl.setValue('', { emitEvent: false });
    }

    if (!this.needsRollbackPlan()) {
      rollbackPlanControl.setValue('', { emitEvent: false });
    }

    scheduledDateControl.updateValueAndValidity({ emitEvent: false });
    rollbackPlanControl.updateValueAndValidity({ emitEvent: false });
  }

  private focusFirstInvalidControl(): void {
    queueMicrotask(() => {
      const hostElement = this.host.nativeElement as HTMLElement;
      const firstInvalidControl = hostElement.querySelector<HTMLElement>(
        'input.ng-invalid, select.ng-invalid, textarea.ng-invalid',
      );

      firstInvalidControl?.focus();
    });
  }

  private toDraft(): WorkflowRequestDraft {
    const formValue = this.form.getRawValue();

    return {
      title: formValue.title.trim(),
      owner: formValue.owner.trim(),
      environment: formValue.environment,
      summary: formValue.summary.trim(),
      status: formValue.status,
      risk: formValue.risk,
      scheduledDate: formValue.scheduledDate || null,
      requiresCoordinator: formValue.requiresCoordinator,
      rollbackPlan: formValue.rollbackPlan.trim(),
    };
  }

  private toFormValue(request: WorkflowRequest) {
    return {
      title: request.title,
      owner: request.owner,
      environment: request.environment,
      summary: request.summary,
      status: request.status,
      risk: request.risk,
      scheduledDate: request.scheduledDate ?? '',
      requiresCoordinator: request.requiresCoordinator,
      rollbackPlan: request.rollbackPlan,
    };
  }

  private emptyFormValue() {
    return {
      title: '',
      owner: '',
      environment: 'customer-app' as WorkflowEnvironment,
      summary: '',
      status: 'draft' as WorkflowRequestStatus,
      risk: 'medium' as WorkflowRequestRisk,
      scheduledDate: '',
      requiresCoordinator: false,
      rollbackPlan: '',
    };
  }
}