let tasks = loadTasks();
let filter = 'all';

const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const task = {
    id: Date.now(),
    text: input.value.trim(),
    completed: false,
  };

  tasks.push(task);
  saveTasks(tasks);
  renderTasks(getFilteredTasks());
  input.value = '';
});

function toggleTask(id) {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks(tasks);
  renderTasks(getFilteredTasks());
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks(tasks);
  renderTasks(getFilteredTasks());
}

function getFilteredTasks() {
  if (filter === 'active') return tasks.filter((t) => !t.completed);
  if (filter === 'completed') return tasks.filter((t) => t.completed);
  return tasks;
}

document.querySelectorAll('.filters button').forEach((btn) => {
  btn.onclick = () => {
    filter = btn.dataset.filter;
    renderTasks(getFilteredTasks());
  };
});

document.getElementById('themeToggle').onclick = () => {
  document.body.classList.toggle('dark');
};

renderTasks(getFilteredTasks());
