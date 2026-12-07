import assert from 'node:assert/strict';
import test from 'node:test';
import { addTodo, deleteTodo, filterTodos, toggleTodo } from '../src/todos.js';

const todos = [
  { id: '1', title: '跑通构建', completed: false },
  { id: '2', title: '启动应用', completed: true },
];

test('新增待办时去掉首尾空白', () => {
  assert.deepEqual(addTodo(todos, '  检查 PR  ', '3').at(-1), {
    id: '3', title: '检查 PR', completed: false,
  });
  assert.equal(todos.length, 2);
});

test('纯空白标题不会新增待办', () => {
  assert.equal(addTodo(todos, '  ', '3'), todos);
});

test('待办可以标记完成并恢复', () => {
  const completed = toggleTodo(todos, '1');
  assert.equal(completed[0].completed, true);
  assert.deepEqual(toggleTodo(completed, '1'), todos);
  assert.equal(todos[0].completed, false);
});

test('删除只移除指定待办', () => {
  assert.deepEqual(deleteTodo(todos, '1'), [todos[1]]);
  assert.deepEqual(deleteTodo(todos, 'missing'), todos);
});

test('按完成状态筛选', () => {
  assert.deepEqual(filterTodos(todos, 'active'), [todos[0]]);
  assert.deepEqual(filterTodos(todos, 'completed'), [todos[1]]);
  assert.deepEqual(filterTodos(todos, 'all'), todos);
});
