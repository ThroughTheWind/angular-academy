import { Component } from '@angular/core';
import { TaskCardComponent } from './task-card';
import { TaskFilterBarComponent } from './task-filter-bar';
import { BoardTask, initialTasks, TaskFilter } from './task.model';

@Component({
  selector: 'app-root',
  imports: [TaskFilterBarComponent, TaskCardComponent],
  template: `
    <main class="exercise-shell">
      <header class="exercise-header">
        <p class="eyebrow">Angular Academy solution</p>
        <h1>Componentized focus board</h1>
        <p class="intro">
          The root component now owns orchestration only. Filters and cards are responsible for their
          own rendering, while state still flows from the parent down through inputs and back up through outputs.
        </p>
      </header>

      <section class="exercise-layout">
        <aside class="exercise-brief">
          <h2>Why this split works</h2>
          <ol>
            <li>The filter bar owns the repeated filter-button markup.</li>
            <li>The task card owns card presentation and its action button.</li>
            <li>The root component still owns task state and filter selection.</li>
            <li>The data flow stays visible instead of disappearing into implicit shared state.</li>
          </ol>
        </aside>

        <section class="board-panel" aria-label="Focus board solution">
          <app-task-filter-bar
            [currentFilter]="currentFilter"
            (filterChange)="setFilter($event)"
          />

          <div class="task-grid">
            @for (task of visibleTasks; track task.id) {
              <app-task-card [task]="task" (toggleTask)="toggleTask($event)" />
            } @empty {
              <article class="task-empty">
                No cards match this filter yet. Try a different filter.
              </article>
            }
          </div>
        </section>
      </section>
    </main>
  `,
})
export class App {
  protected currentFilter: TaskFilter = 'all';
  protected tasks = initialTasks;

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
