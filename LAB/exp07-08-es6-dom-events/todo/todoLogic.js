/**
 * Section 6: Practical Exercise - ES6 To-Do Task Class & Pure State Helpers
 * Shared by the standalone To-Do page and Node.js automated tests.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Exp0708Todo = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  let sequence = 0;

  class Task {
    constructor(title) {
      sequence += 1;
      this.id = Date.now() * 1000 + (sequence % 1000);
      this.title = title;
      this.completed = false;
      this.createdAt = new Date().toISOString();
    }
  }

  function createTaskList(tasks, rawTitle) {
    const title = typeof rawTitle === 'string' ? rawTitle.trim() : '';
    if (!title) return { ok: false, error: 'Please enter a task title.', tasks };
    const nextTask = new Task(title);
    return { ok: true, task: nextTask, tasks: [...tasks, nextTask] };
  }

  function toggleTaskById(tasks, id) {
    return tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
  }

  function deleteTaskById(tasks, id) {
    return tasks.filter((task) => task.id !== id);
  }

  function filterTasks(tasks, mode = 'all') {
    if (mode === 'active') return tasks.filter((t) => !t.completed);
    if (mode === 'completed') return tasks.filter((t) => t.completed);
    return [...tasks];
  }

  return {
    Task,
    createTaskList,
    toggleTaskById,
    deleteTaskById,
    filterTasks
  };
});
