// --- STATE ---
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// --- SELECTORS ---
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyMsg = document.getElementById('emptyMsg');
const taskCount = document.getElementById('taskCount');
const clearBtn = document.getElementById('clearBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

// --- SAVE TO LOCALSTORAGE ---
function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// --- RENDER ---
function render() {
  taskList.innerHTML = '';

  const filtered = tasks.filter(task => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');

    li.innerHTML = `
      <div class="task-check" data-id="${task.id}">${task.completed ? '✓' : ''}</div>
      <span class="task-text">${task.text}</span>
      <button class="task-delete" data-id="${task.id}">✕</button>
    `;

    taskList.appendChild(li);
  });

  // show/hide empty message
  emptyMsg.classList.toggle('visible', filtered.length === 0);

  // update count
  const active = tasks.filter(t => !t.completed).length;
  taskCount.textContent = `${active} task${active !== 1 ? 's' : ''} left`;
}

// --- ADD TASK ---
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  taskInput.value = '';
  save();
  render();
}

// --- TOGGLE COMPLETE ---
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  save();
  render();
}

// --- DELETE TASK ---
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  save();
  render();
}

// --- CLEAR COMPLETED ---
clearBtn.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.completed);
  save();
  render();
});

// --- EVENT LISTENERS ---
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

taskList.addEventListener('click', (e) => {
  const id = Number(e.target.dataset.id);
  if (e.target.classList.contains('task-check')) toggleTask(id);
  if (e.target.classList.contains('task-delete')) deleteTask(id);
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

// --- INIT ---
render();