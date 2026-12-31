// The rule: when a story is past its due date and not done, every subtask that nobody
// has started ("Idea") loses its assignee, so somebody else can pick it up.
export function releaseOverdue(stories, today) {
  const released = [];
  for (const story of stories) {
    if (story.done || story.dueDate >= today) continue;
    for (const task of story.subtasks) {
      if (task.status === 'Idea' && task.assignee !== null) {
        released.push({ task: task.name, was: task.assignee });
        task.assignee = null;
      }
    }
  }
  return released;
}
