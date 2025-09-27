const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskDateTime = document.getElementById('taskDateTime');
const taskLists = document.getElementById('taskLists');

let tasks = [];

taskForm.addEventListener('submit', e => {
  e.preventDefault();
  const text = taskInput.value.trim();
  const dateTime = taskDateTime.value;
  if (text) {
    tasks.push({ text, dateTime, completed: false });
    taskInput.value = '';
    taskDateTime.value = '';
    renderTasks();
  }
});

function renderTasks() {
  taskLists.innerHTML = '';
  tasks.forEach((task, index) => {
    const taskEl = document.createElement('div');
    taskEl.className = 'task' + (task.completed ? ' completed' : '');

    const info = document.createElement('div');
    info.className = 'task-info';
    info.innerHTML = `<strong>${task.text}</strong><br><small>${task.dateTime || ''}</small>`;

    const buttons = document.createElement('div');
    buttons.className = 'task-buttons';

    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✔';
    completeBtn.onclick = () => {
      task.completed = !task.completed;
      renderTasks();
    };

    const editBtn = document.createElement('button');
    editBtn.textContent = '✎';
    editBtn.className = 'edit';
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑';
    deleteBtn.className = 'delete';
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      renderTasks();
    };

    buttons.appendChild(completeBtn);
    buttons.appendChild(editBtn);
    buttons.appendChild(deleteBtn);

    taskEl.appendChild(info);
    taskEl.appendChild(buttons);
    taskLists.appendChild(taskEl);
  });
}

function editTask(index) {
  const task = tasks[index];
  const newText = prompt('Edit task:', task.text);
  if (newText !== null) {
    task.text = newText.trim();
    renderTasks();
  }
}