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

export const initialTasks: BoardTask[] = [
  {
    id: 1,
    title: 'Break the board into focused pieces',
    summary: 'The root now delegates repeated rendering to standalone children with clear responsibilities.',
    owner: 'Amina',
    track: 'components',
    status: 'In progress',
    complete: false,
  },
  {
    id: 2,
    title: 'Make the template easier to scan',
    summary: 'The filter bar and card templates are now short enough to review without losing context.',
    owner: 'Luis',
    track: 'templates',
    status: 'Needs attention',
    complete: false,
  },
  {
    id: 3,
    title: 'Preserve styling ownership',
    summary: 'Card styling stays close to the card component, while page layout stays at the root level.',
    owner: 'Mira',
    track: 'styling',
    status: 'Blocked',
    complete: false,
  },
  {
    id: 4,
    title: 'Keep data flow obvious',
    summary: 'The root still owns state changes and children emit events instead of mutating shared state directly.',
    owner: 'Chen',
    track: 'components',
    status: 'In progress',
    complete: true,
  },
];