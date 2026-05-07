export type TaskFilter = 'all' | 'components' | 'templates' | 'styling';

export interface BoardTask {
  id: number;
  title: string;
  summary: string;
  owner: string;
  track: Exclude<TaskFilter, 'all'>;
  status: 'Needs attention' | 'In progress' | 'Blocked';
  complete: boolean;
}

export const taskFilters: TaskFilter[] = ['all', 'components', 'templates', 'styling'];

export const filterLabels: Record<TaskFilter, string> = {
  all: 'All tracks',
  components: 'Components',
  templates: 'Templates',
  styling: 'Styling',
};

export const starterTasks: BoardTask[] = [
  {
    id: 1,
    title: 'Break the board into focused pieces',
    summary: 'The page works, but the root component owns every visual responsibility right now.',
    owner: 'Amina',
    track: 'components',
    status: 'In progress',
    complete: false,
  },
  {
    id: 2,
    title: 'Make the template easier to scan',
    summary: 'The current markup is readable enough to start, but it should become easier to reason about.',
    owner: 'Luis',
    track: 'templates',
    status: 'Needs attention',
    complete: false,
  },
  {
    id: 3,
    title: 'Preserve styling ownership',
    summary: 'Refactor the UI without moving presentation rules into TypeScript or overusing global styles.',
    owner: 'Mira',
    track: 'styling',
    status: 'Blocked',
    complete: false,
  },
  {
    id: 4,
    title: 'Keep data flow obvious',
    summary: 'Once child components exist, the root should still remain the place where task state is coordinated.',
    owner: 'Chen',
    track: 'components',
    status: 'In progress',
    complete: true,
  },
];