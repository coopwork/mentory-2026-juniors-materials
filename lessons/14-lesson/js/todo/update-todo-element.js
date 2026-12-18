
export function updateTodoElement(event) {
  const clickedElement = event.target;
  const isCompletedCheckbox = clickedElement.closest('[data-action]')?.getAttribute('data-action') === 'toggle-completed'

  if (!isCompletedCheckbox) return;

  const isChecked = !!clickedElement.checked;

  const parent = clickedElement.closest('.todo-item[data-task-id]');
  parent.setAttribute('data-completed', String(isChecked))
}