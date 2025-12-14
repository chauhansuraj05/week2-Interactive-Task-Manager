function renderTasks(tasks) {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;

    li.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''}>
      <span>${task.text}</span>
      <button>Delete</button>
    `;

    li.querySelector('input').onclick = () => toggleTask(task.id);
    li.querySelector('button').onclick = () => deleteTask(task.id);

    taskList.appendChild(li);
  });

  updateStats();
}
