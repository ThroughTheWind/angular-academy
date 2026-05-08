import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { WorkflowRequestStore } from './workflow-request.store';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly store = inject(WorkflowRequestStore);

  protected readonly coordinatorAccess = this.store.coordinatorAccess;

  constructor() {
    this.store.bootstrap();
  }

  protected updateCoordinatorAccess(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    this.store.setCoordinatorAccess(Boolean(input?.checked));
  }
}
