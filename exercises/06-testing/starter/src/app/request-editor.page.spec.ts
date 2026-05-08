import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';
import { RequestEditorPageComponent } from './request-editor.page';
import { WorkflowRequestStore } from './workflow-request.store';

describe('RequestEditorPageComponent', () => {
  it('creates the editor page through Angular TestBed', () => {
    TestBed.configureTestingModule({
      imports: [RequestEditorPageComponent],
      providers: [
        provideRouter([]),
        {
          provide: WorkflowRequestStore,
          useValue: {
            createRequest: vi.fn(),
            updateRequest: vi.fn(),
          },
        },
      ],
    });

    const fixture = TestBed.createComponent(RequestEditorPageComponent);

    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it.todo('requires scheduled date and rollback plan when a request becomes scheduled and high risk');

  it.todo('submits a valid draft through the store and navigates to the saved request');
});