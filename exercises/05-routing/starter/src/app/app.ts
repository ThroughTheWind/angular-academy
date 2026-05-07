import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { OperationsWorkspaceService } from './operations-workspace.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  styleUrl: './app.scss',
  template: `
    <main class="exercise-shell">
      <header class="exercise-header">
        <p class="eyebrow">Angular Academy exercise starter</p>
        <h1>Operations route lab</h1>
        <p class="intro">
          The screens work, but the navigation model is messy. Related routes are scattered across
          the top level, routed components repeat access checks, and route-param data loading is handled
          locally instead of where navigation is decided.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Your refactor target</h2>
          <ol>
            <li>Move route-entry access control into a guard.</li>
            <li>Prepare route-level request data with a resolver when the screen depends on it.</li>
            <li>Group related routes under the same feature branch.</li>
            <li>Keep screen-specific UI behavior in the routed components.</li>
          </ol>
        </aside>

        <section class="board-panel" aria-label="Operations route lab">
          <div class="route-toolbar">
            <nav class="workspace-nav" aria-label="Route lab navigation">
              <a routerLink="/overview" routerLinkActive="nav-link--active" class="nav-link">Overview</a>
              <a routerLink="/requests" routerLinkActive="nav-link--active" class="nav-link">Requests</a>
            </nav>

            <label class="access-toggle">
              <input type="checkbox" [checked]="coordinatorAccess()" (change)="onAccessToggle($event)" />
              <span>Coordinator access</span>
            </label>
          </div>

          <router-outlet />
        </section>
      </section>
    </main>
  `,
})
export class App {
  private readonly workspace = inject(OperationsWorkspaceService);

  protected readonly coordinatorAccess = this.workspace.coordinatorAccess;

  protected onAccessToggle(event: Event): void {
    this.workspace.setCoordinatorAccess((event.target as HTMLInputElement).checked);
  }
}
