import { Component, input, output } from '@angular/core';
import { BoardTask, filterLabels } from './task.model';

@Component({
  selector: 'app-task-card',
  imports: [],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
})
export class TaskCardComponent {
  readonly task = input.required<BoardTask>();
  readonly toggleTask = output<number>();

  protected readonly filterLabels = filterLabels;
}