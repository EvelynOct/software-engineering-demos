import { releaseOverdue } from './release-overdue.js';

const stories = [
  {
    name: 'Shoe size filter',
    dueDate: '2026-11-28',
    done: false,
    subtasks: [
      { name: 'Backend API', status: 'Idea', assignee: 'Alice' },
      { name: 'Frontend page', status: 'In Progress', assignee: 'Bob' },
      { name: 'Connect both', status: 'Idea', assignee: 'Charlie' },
      { name: 'Write tests', status: 'Testing', assignee: 'David' },
    ],
  },
];
const board = () => console.table(stories[0].subtasks.map((t) => ({ ...t, assignee: t.assignee ?? 'Unassigned' })));

console.log('28 November, the due date');
releaseOverdue(stories, '2026-11-28');
board();
console.log('29 November, 02:00: the rule runs');
releaseOverdue(stories, '2026-11-29');
board();
