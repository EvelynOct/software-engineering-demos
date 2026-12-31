import { expect, test } from 'vitest';
import { releaseOverdue } from './release-overdue.js';

const story = (change = {}) => ({
  dueDate: '2026-11-28',
  done: false,
  subtasks: [{ name: 'API', status: 'Idea', assignee: 'Alice' }],
  ...change,
});

test('releases a task that nobody started, the day after the due date', () => {
  const s = story();
  expect(releaseOverdue([s], '2026-11-29')).toEqual([{ task: 'API', was: 'Alice' }]);
  expect(s.subtasks[0].assignee).toBeNull();
});

test('leaves the task alone on the due date itself', () => {
  expect(releaseOverdue([story()], '2026-11-28')).toEqual([]);
});

test('never touches work in progress or a finished story', () => {
  const started = story({ subtasks: [{ name: 'API', status: 'In Progress', assignee: 'Bob' }] });
  expect(releaseOverdue([started, story({ done: true })], '2026-11-29')).toEqual([]);
});
