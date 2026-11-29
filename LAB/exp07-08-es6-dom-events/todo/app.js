// Section 6: Practical Exercise - Interactive ES6 To-Do App (DOM + Event Delegation)
(() => {
  const { createTaskList, toggleTaskById, deleteTaskById, filterTasks } = window.Exp0708Todo;

  let tasks = [];
  let currentFilter = 'all';

  const taskForm = document.getElementById('taskForm');
  const taskInput = document.getElementById('taskInput');
  const taskList = document.getElementById('taskList');
  const taskStats = document.getElementById('taskStats');
  const errorBanner = document.getElementById('todoError');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const clearCompletedBtn = document.getElementById('clearCompletedBtn');

  const renderTasks = () => {
    taskList.innerHTML = '';
    const visibleTasks = filterTasks(tasks, currentFilter);

    const activeCount = tasks.filter((t) => !t.completed).length;
    taskStats.textContent = `${tasks.length} total • ${activeCount} remaining`;

    if (visibleTasks.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent =
        tasks.length === 0
          ? 'No tasks yet. Add one above!'
          : 'No tasks match this filter.';
      taskList.appendChild(empty);
      return;
    }

    visibleTasks.forEach(({ id, title, completed }) => {
      const li = document.createElement('li');
      li.dataset.id = String(id);
      if (completed) li.classList.add('completed-row');

      const span = document.createElement('span');
      span.className = 'task-title';
      span.textContent = title;
      if (completed) span.classList.add('done');

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.textContent = 'Delete';
      delBtn.className = 'delete-btn';

      li.append(span, delBtn);
      taskList.appendChild(li);
    });
  };

  const handleAdd = () => {
    const result = createTaskList(tasks, taskInput.value);
    if (!result.ok) {
      errorBanner.textContent = result.error;
      errorBanner.classList.remove('hidden');
      return;
    }

    errorBanner.classList.add('hidden');
    tasks = result.tasks;
    taskInput.value = '';
    taskInput.focus();
    renderTasks();
  };

  taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    handleAdd();
  });

  // Event delegation for toggle & delete
  taskList.addEventListener('click', (event) => {
    const li = event.target.closest('li[data-id]');
    if (!li) return;
    const id = Number(li.dataset.id);

    if (event.target.classList.contains('delete-btn')) {
      tasks = deleteTaskById(tasks, id);
    } else {
      tasks = toggleTaskById(tasks, id);
    }
    renderTasks();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
      renderTasks();
    });
  });

  clearCompletedBtn.addEventListener('click', () => {
    tasks = tasks.filter((t) => !t.completed);
    renderTasks();
  });

  renderTasks();
})();
