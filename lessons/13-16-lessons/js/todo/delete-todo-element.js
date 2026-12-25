import { deleteTodoRequest } from "./api.js";
import { todos_list } from "./index.js";
import { updateTodoDashboard } from "./todo-dashboard.js";

export function deleteTodoElement(id) {
  if (!id) return;

  const element = document.querySelector(`.todo-item[data-task-id="${id}"]`)

  if (!element) return;

  element.remove();
}

export async function deleteTodo(event) {
  const clickedElement = event.target;

  const isDeleteButton = clickedElement.closest('[data-action]')?.getAttribute('data-action') === 'delete'

  if (!isDeleteButton) return todos_list

  const parent = clickedElement.closest('.todo-item[data-task-id]');
  const id = parent.getAttribute('data-task-id');

  const actions = parent.querySelectorAll('button, input');
  actions.forEach(btn => {
    btn.setAttribute('disabled', true)
  });

  await deleteTodoRequest(id);

  const updatedTodos = todos_list.filter(todo => String(todo.id) !== String(id))

  updateTodoDashboard(updatedTodos);
  deleteTodoElement(id);

  return updatedTodos;
}

export async function deleteAllComplitedTodos(event, panel) {
  const clickedElement = event.target;

  const isClearButton = clickedElement.closest('[data-action]')?.getAttribute('data-action') === 'clear-completed'

  if (!isClearButton) return todos_list

  const parent = panel.querySelector('.todo-list[data-task-list]');

  const completedTodos = parent.querySelectorAll('.todo-item[data-task-id][data-completed="true"]');

  completedTodos.forEach((todo) => {
    const actions = todo.querySelectorAll('button, input');
    actions.forEach(btn => {
      btn.setAttribute('disabled', true)
    });
  });

  let updatedTodos = [...todos_list];

  const deleteRequests = [];

  for (const todo of completedTodos) {
    const id = todo.getAttribute('data-task-id');
    deleteRequests.push(deleteTodoRequest(id));
  };

  const result = await Promise.allSettled(deleteRequests);

  result.forEach(({ status, value }) => {
    if (status === 'fulfilled') {
      deleteTodoElement(value);
      updatedTodos = updatedTodos.filter(todo => String(todo.id) !== String(value));
    }
  });

  updateTodoDashboard(updatedTodos);
  return updatedTodos;
}