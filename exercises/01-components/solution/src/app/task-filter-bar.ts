import { Component, input, output } from '@angular/core';
import { filterLabels, taskFilters, TaskFilter } from './task.model';

@Component({
  selector: 'app-task-filter-bar',
  imports: [],
  templateUrl: './task-filter-bar.html',
  styleUrl: './task-filter-bar.scss',
})
export class TaskFilterBarComponent {
  readonly currentFilter = input.required<TaskFilter>();
  readonly filterChange = output<TaskFilter>();

  protected readonly filters = taskFilters;
  protected readonly filterLabels = filterLabels;
}