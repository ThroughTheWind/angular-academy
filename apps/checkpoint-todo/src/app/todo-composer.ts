import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoDraft, todoTrackLabels, todoTracks, TodoTrack } from './todo.model';

@Component({
  selector: 'app-todo-composer',
  imports: [FormsModule],
  templateUrl: './todo-composer.html',
  styleUrl: './todo-composer.scss',
})
export class TodoComposerComponent {
  readonly todoCreated = output<TodoDraft>();

  protected draftTitle = '';
  protected draftNote = '';
  protected draftTrack: TodoTrack = 'components';
  protected readonly trackOptions = todoTracks;
  protected readonly trackLabels = todoTrackLabels;

  protected submit(): void {
    const title = this.draftTitle.trim();
    const note = this.draftNote.trim();

    if (!title) {
      return;
    }

    this.todoCreated.emit({
      title,
      note: note || 'Follow up on this checkpoint item.',
      track: this.draftTrack,
    });

    this.draftTitle = '';
    this.draftNote = '';
    this.draftTrack = 'components';
  }
}