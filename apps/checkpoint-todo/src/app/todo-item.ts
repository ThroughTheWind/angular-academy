import { Component, input, output } from '@angular/core';
import { TodoItem, todoTrackLabels } from './todo.model';

@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.scss',
})
export class TodoItemComponent {
  readonly todo = input.required<TodoItem>();
  readonly toggleRequested = output<number>();
  readonly removeRequested = output<number>();

  protected readonly trackLabels = todoTrackLabels;
}