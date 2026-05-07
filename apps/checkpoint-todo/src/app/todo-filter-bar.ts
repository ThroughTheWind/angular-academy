import { Component, input, output } from '@angular/core';
import { TodoCounts, todoFilterLabels, todoFilters, TodoFilter } from './todo.model';

@Component({
  selector: 'app-todo-filter-bar',
  imports: [],
  templateUrl: './todo-filter-bar.html',
  styleUrl: './todo-filter-bar.scss',
})
export class TodoFilterBarComponent {
  readonly currentFilter = input.required<TodoFilter>();
  readonly counts = input.required<TodoCounts>();
  readonly filterChange = output<TodoFilter>();

  protected readonly filters = todoFilters;
  protected readonly labels = todoFilterLabels;
}