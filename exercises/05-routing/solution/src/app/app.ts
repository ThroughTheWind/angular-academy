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
        <p class="eyebrow">Angular Academy solution</p>
        <h1>Operations route lab</h1>
        <p class="intro">
          The screens are the same, but the navigation model is now coherent. Related request routes sit
          under one feature branch, edit access is checked before activation, and route-readiness data is
          prepared where the router can reason about it.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Why this route split works</h2>
          <ol>
            <li>Request routes are grouped under one shared feature path.</li>
            <li>Edit access is blocked before the screen activates.</li>
            <li>Detail and edit screens receive resolved request data instead of loading it themselves.</li>
            <li>The routed components still decide how each screen behaves once navigation succeeds.</li>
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
