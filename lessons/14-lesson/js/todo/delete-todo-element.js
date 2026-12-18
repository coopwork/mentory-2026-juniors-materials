import { deleteTodoRequest } from "./api.js";

export function deleteTodoElement(id) {
  if (!id) return;

  const element = document.querySelector(`.todo-item[data-task-id="${id}"]`)

  if (!element) return;

  element.remove();
}

export async function deleteTodo(event) {
  const clickedElement = event.target;

  const isDeleteButton = clickedElement.closest('[data-action]')?.getAttribute('data-action') === 'delete'

  if (!isDeleteButton) return
dd
  const parent = clickedElement.closest('.todo-item[data-task-id]');
  const id = parent.getAttribute('data-task-id');

  await deleteTodoRequest(id);

  deleteTodoElement(id);
}

export async function deleteAllComplitedTodos(event, panel) {
  const clickedElement = event.target;

  const isClearButton = clickedElement.closest('[data-action]')?.getAttribute('data-action') === 'clear-completed'

  if (!isClearButton) return

  const parent = panel.querySelector('.todo-list[data-task-list]');

  const completedTodos = parent.querySelectorAll('.todo-item[data-task-id][data-completed="true"]');

  for (const todo of completedTodos) {
    const id = todo.getAttribute('data-task-id');
    await deleteTodoRequest(id);
    deleteTodoElement(id);
  };
}