export type TodoFilter = 'all' | 'active' | 'done';
export type TodoTrack = 'components' | 'templates' | 'styling';

export interface TodoItem {
  id: number;
  title: string;
  note: string;
  track: TodoTrack;
  done: boolean;
}

export interface TodoDraft {
  title: string;
  note: string;
  track: TodoTrack;
}

export type TodoCounts = Record<TodoFilter, number>;

export const todoFilters: TodoFilter[] = ['all', 'active', 'done'];
export const todoTracks: TodoTrack[] = ['components', 'templates', 'styling'];

export const todoFilterLabels: Record<TodoFilter, string> = {
  all: 'All tasks',
  active: 'Active',
  done: 'Done',
};

export const todoTrackLabels: Record<TodoTrack, string> = {
  components: 'Components',
  templates: 'Templates',
  styling: 'Styling',
};

export const seedTodos: TodoItem[] = [
  {
    id: 1,
    title: 'Split the page into small standalone components',
    note: 'Keep orchestration in the root, but move repeated rendering to focused children.',
    track: 'components',
    done: false,
  },
  {
    id: 2,
    title: 'Use bindings that make state transitions obvious',
    note: 'The UI should communicate why a task is active or done without hiding logic in the template.',
    track: 'templates',
    done: true,
  },
  {
    id: 3,
    title: 'Keep styling close to the component that owns the markup',
    note: 'Do not move presentation rules into TypeScript or global CSS without a strong reason.',
    track: 'styling',
    done: false,
  },
];