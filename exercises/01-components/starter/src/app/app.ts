import { Component } from '@angular/core';
import { BoardTask, filterLabels, starterTasks, taskFilters, TaskFilter } from './task.model';

@Component({
  selector: 'app-root',
  imports: [],
  template: `
    <main class="exercise-shell">
      <header class="exercise-header">
        <p class="eyebrow">Angular Academy exercise starter</p>
        <h1>Monolithic focus board</h1>
        <p class="intro">
          This starter is intentionally crowded. It works, but it asks the root component to own
          filters, card markup, actions, and presentation all at once.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Your refactor target</h2>
          <ol>
            <li>Extract the filter buttons into a standalone component.</li>
            <li>Extract each task card into a standalone component.</li>
            <li>Keep state ownership in the root component.</li>
            <li>Use inputs and outputs for component communication.</li>
          </ol>
        </aside>

        <section class="board-panel" aria-label="Focus board">
          <div class="filter-row" role="toolbar" aria-label="Focus filters">
            @for (filter of filters; track filter) {
              <button
                type="button"
                class="filter-chip"
                [class.active]="filter === currentFilter"
                (click)="setFilter(filter)"
              >
                {{ filterLabels[filter] }}
              </button>
            }
          </div>

          <div class="task-grid">
            @for (task of visibleTasks; track task.id) {
              <article class="task-card">
                <div class="task-card__meta">
                  <span class="task-tag">{{ filterLabels[task.track] }}</span>
                  <span class="task-owner">{{ task.owner }}</span>
                </div>

                <h3>{{ task.title }}</h3>
                <p>{{ task.summary }}</p>

                <div class="task-card__footer">
                  <span class="task-status" [class.task-status--done]="task.complete">
                    {{ task.complete ? 'Ready for review' : task.status }}
                  </span>

                  <button type="button" class="task-action" (click)="toggleTask(task.id)">
                    {{ task.complete ? 'Mark active' : 'Mark ready' }}
                  </button>
                </div>
              </article>
            } @empty {
              <article class="task-empty">
                No cards match this filter yet. Adjust the filter state or restore the starter data.
              </article>
            }
          </div>
        </section>
      </section>
    </main>
  `,
})
export class App {
  protected readonly filters = taskFilters;
  protected readonly filterLabels = filterLabels;
  protected currentFilter: TaskFilter = 'all';
  protected tasks = starterTasks;

  protected get visibleTasks(): BoardTask[] {
    if (this.currentFilter === 'all') {
      return this.tasks;
    }

    return this.tasks.filter((task) => task.track === this.currentFilter);
  }

  protected setFilter(filter: TaskFilter): void {
    this.currentFilter = filter;
  }

  protected toggleTask(taskId: number): void {
    this.tasks = this.tasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            complete: !task.complete,
            status: task.complete ? 'Needs attention' : task.status,
          }
        : task,
    );
  }
}
