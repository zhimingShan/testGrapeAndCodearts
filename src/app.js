import { addTodo, deleteTodo, filterTodos, toggleTodo } from './todos.js';

const storageKey = 'grape-todo-demo-v1';
const starterTodos = [
  { id: 'demo-1', title: '启动待办清单', completed: true },
  { id: 'demo-2', title: '添加并完成一条待办', completed: false },
  { id: 'demo-3', title: '用一条需求验证流水线', completed: false },
];
const titleInput = document.querySelector('#task-title');
const tasks = document.querySelector('#tasks');
const empty = document.querySelector('#empty');
const progress = document.querySelector('#progress');
const progressLabel = document.querySelector('#progress-label');
const storageError = document.querySelector('#storage-error');
const filters = document.querySelectorAll('[data-filter]');

let activeFilter = 'all';
let todos = readTodos();

function readTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.every(todo =>
      todo && typeof todo.id === 'string' && typeof todo.title === 'string' &&
      typeof todo.completed === 'boolean'
    )) return saved;
  } catch {
    storageError.hidden = false;
  }
  return starterTodos;
}

function updateTodos(nextTodos) {
  todos = nextTodos;
  try {
    localStorage.setItem(storageKey, JSON.stringify(todos));
    storageError.hidden = true;
  } catch {
    storageError.hidden = false;
  }
  render();
}

function createTaskRow(todo) {
  const row = document.createElement('li');
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  const title = document.createElement('span');
  const remove = document.createElement('button');

  row.classList.toggle('completed', todo.completed);
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;
  checkbox.addEventListener('change', () => {
    updateTodos(toggleTodo(todos, todo.id));
    const updatedRow = Array.from(tasks.children).find(task => task.dataset.id === todo.id);
    (updatedRow?.querySelector('input') ?? document.querySelector('[aria-pressed="true"]')).focus();
  });
  title.textContent = todo.title;
  label.append(checkbox, title);
  remove.type = 'button';
  remove.className = 'remove';
  remove.textContent = '删除';
  remove.setAttribute('aria-label', `删除 ${todo.title}`);
  remove.addEventListener('click', () => {
    updateTodos(deleteTodo(todos, todo.id));
    titleInput.focus();
  });
  row.dataset.id = todo.id;
  row.append(label, remove);
  return row;
}

function render() {
  const completedCount = filterTodos(todos, 'completed').length;
  progress.max = todos.length || 1;
  progress.value = completedCount;
  progressLabel.textContent = `已完成 ${completedCount} / ${todos.length}`;
  const visibleTodos = filterTodos(todos, activeFilter);
  tasks.replaceChildren(...visibleTodos.map(createTaskRow));
  empty.hidden = visibleTodos.length > 0;
  const messages = { all: '还没有待办，添加一条开始吧。', active: '没有待完成的事项。', completed: '还没有已完成的事项。' };
  empty.textContent = messages[activeFilter];
}

document.querySelector('#task-form').addEventListener('submit', event => {
  event.preventDefault();
  const id = crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join('-');
  const nextTodos = addTodo(todos, titleInput.value, id);
  if (nextTodos === todos) return;
  if (activeFilter === 'completed') setFilter('all');
  updateTodos(nextTodos);
  titleInput.value = '';
  titleInput.focus();
});

function setFilter(filter) {
  activeFilter = filter;
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === filter));
}

filters.forEach(button => button.addEventListener('click', () => {
  setFilter(button.dataset.filter);
  render();
}));

render();
