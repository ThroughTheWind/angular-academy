import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { RequestEditorPageComponent } from './request-editor.page';
import { WorkflowRequestStore } from './workflow-request.store';

describe('RequestEditorPageComponent', () => {
  const createRequest = vi.fn();
  const updateRequest = vi.fn();
  let router: Router;

  beforeEach(() => {
    createRequest.mockReset();
    updateRequest.mockReset();

    TestBed.configureTestingModule({
      imports: [RequestEditorPageComponent],
      providers: [
        provideRouter([]),
        {
          provide: WorkflowRequestStore,
          useValue: {
            createRequest,
            updateRequest,
          },
        },
      ],
    });

    router = TestBed.inject(Router);
  });

  it('requires scheduled date and rollback plan when a request becomes scheduled and high risk', () => {
    const fixture = TestBed.createComponent(RequestEditorPageComponent);
    const component = fixture.componentInstance as unknown as {
      form: RequestEditorPageComponent['form'];
    };

    fixture.detectChanges();

    component.form.controls.status.setValue('scheduled');
    component.form.controls.risk.setValue('high');
    component.form.controls.scheduledDate.setValue('');
    component.form.controls.rollbackPlan.setValue('');
    component.form.controls.scheduledDate.markAsTouched();
    component.form.controls.rollbackPlan.markAsTouched();
    fixture.detectChanges();

    expect(component.form.controls.scheduledDate.hasError('required')).toBe(true);
    expect(component.form.controls.rollbackPlan.hasError('required')).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Scheduled date');
    expect(fixture.nativeElement.textContent).toContain('Rollback plan');
  });

  it('submits a valid draft through the store and navigates to the saved request', () => {
    const fixture = TestBed.createComponent(RequestEditorPageComponent);
    const component = fixture.componentInstance as unknown as {
      form: RequestEditorPageComponent['form'];
      submitRequest: () => void;
    };
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    createRequest.mockReturnValue({
      id: 301,
      title: 'Payments retry window',
      owner: 'Nadia Ross',
      environment: 'payments',
      summary: 'Expand the retry window before the nightly settlement run reaches the queue limit.',
      status: 'scheduled',
      risk: 'high',
      scheduledDate: '2026-05-17',
      requiresCoordinator: true,
      rollbackPlan: 'Restore the previous retry threshold and clear the queued settlement backlog.',
      updatedAt: '2026-05-05T09:30:00.000Z',
    });

    fixture.detectChanges();

    component.form.setValue({
      title: '  Payments retry window  ',
      owner: '  Nadia Ross  ',
      environment: 'payments',
      summary: '  Expand the retry window before the nightly settlement run reaches the queue limit.  ',
      status: 'scheduled',
      risk: 'high',
      scheduledDate: '2026-05-17',
      requiresCoordinator: true,
      rollbackPlan: '  Restore the previous retry threshold and clear the queued settlement backlog.  ',
    });

    component.submitRequest();

    expect(createRequest).toHaveBeenCalledWith({
      title: 'Payments retry window',
      owner: 'Nadia Ross',
      environment: 'payments',
      summary: 'Expand the retry window before the nightly settlement run reaches the queue limit.',
      status: 'scheduled',
      risk: 'high',
      scheduledDate: '2026-05-17',
      requiresCoordinator: true,
      rollbackPlan: 'Restore the previous retry threshold and clear the queued settlement backlog.',
    });
    expect(navigateSpy).toHaveBeenCalledWith(['/requests', 301]);
  });
});