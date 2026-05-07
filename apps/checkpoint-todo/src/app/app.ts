import { Component } from '@angular/core';
import { TodoComposerComponent } from './todo-composer';
import { TodoFilterBarComponent } from './todo-filter-bar';
import { TodoItemComponent } from './todo-item';
import { TodoCounts, TodoDraft, TodoFilter, TodoItem, seedTodos } from './todo.model';

@Component({
  selector: 'app-root',
  imports: [TodoComposerComponent, TodoFilterBarComponent, TodoItemComponent],
  template: `
    <main class="checkpoint-shell">
      <header class="checkpoint-header">
        <p class="eyebrow">Angular Academy checkpoint</p>
        <h1>Foundations todo board</h1>
        <p class="intro">
          This app consolidates the first beginner modules by combining components, bindings,
          control flow, inputs, outputs, and styling ownership in one small Angular feature.
        </p>
      </header>

      <section class="checkpoint-layout">
        <section class="checkpoint-main">
          <app-todo-composer (todoCreated)="createTodo($event)" />

          <app-todo-filter-bar
            [currentFilter]="currentFilter"
            [counts]="filterCounts"
            (filterChange)="setFilter($event)"
          />

          <div class="todo-grid">
            @for (todo of visibleTodos; track todo.id) {
              <app-todo-item
                [todo]="todo"
                (toggleRequested)="toggleTodo($event)"
                (removeRequested)="removeTodo($event)"
              />
            } @empty {
              <article class="empty-state">
                No tasks match this filter. Add another todo or switch back to a broader filter.
              </article>
            }
          </div>
        </section>

        <aside class="checkpoint-notes">
          <h2>What this checkpoint reinforces</h2>
          <ul>
            <li>parent-owned application state</li>
            <li>standalone child components with inputs and outputs</li>
            <li>template readability through small focused views</li>
            <li>local styling ownership without premature global abstractions</li>
          </ul>
        </aside>
      </section>
    </main>
  `,
})
export class App {
  protected currentFilter: TodoFilter = 'all';
  protected todos = seedTodos;

  protected get visibleTodos(): TodoItem[] {
    switch (this.currentFilter) {
      case 'active':
        return this.todos.filter((todo) => !todo.done);
      case 'done':
        return this.todos.filter((todo) => todo.done);
      default:
        return this.todos;
    }
  }

  protected get filterCounts(): TodoCounts {
    return {
      all: this.todos.length,
      active: this.todos.filter((todo) => !todo.done).length,
      done: this.todos.filter((todo) => todo.done).length,
    };
  }

  protected setFilter(filter: TodoFilter): void {
    this.currentFilter = filter;
  }

  protected createTodo(draft: TodoDraft): void {
    const nextId = Math.max(0, ...this.todos.map((todo) => todo.id)) + 1;

    this.todos = [
      {
        id: nextId,
        title: draft.title,
        note: draft.note,
        track: draft.track,
        done: false,
      },
      ...this.todos,
    ];

    this.currentFilter = 'all';
  }

  protected toggleTodo(todoId: number): void {
    this.todos = this.todos.map((todo) =>
      todo.id === todoId ? { ...todo, done: !todo.done } : todo,
    );
  }

  protected removeTodo(todoId: number): void {
    this.todos = this.todos.filter((todo) => todo.id !== todoId);
  }
}
