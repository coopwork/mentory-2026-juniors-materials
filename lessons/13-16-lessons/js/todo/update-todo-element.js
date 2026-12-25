import { todos_list } from "./index.js";
import { updateTodoRequest } from "./api.js";
import { updateTodoDashboard } from "./todo-dashboard.js";

export async function updateTodoElement(event, updateTodos) {
  const clickedElement = event.target;
  const isCompletedCheckbox = clickedElement.closest('[data-action]')?.getAttribute('data-action') === 'toggle-completed'

  if (!isCompletedCheckbox) return;

  const isChecked = !!clickedElement.checked;

  const parent = clickedElement.closest('.todo-item[data-task-id]');
  const id = parent.getAttribute('data-task-id');

  const result = await updateTodoRequest(id, {
    completed: isChecked
  });

  const updatedTodos = todos_list.map((todo) => {
    if (String(todo.id) === String(id)) {
      return {
        ...todo,
        ...result,
        completed: isChecked,
      }
    }
    return todo;
  });

  updateTodos(updatedTodos);

  updateTodoDashboard(updatedTodos);

  parent.setAttribute('data-completed', String(isChecked));
} 