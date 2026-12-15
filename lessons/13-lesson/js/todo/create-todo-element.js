import { createElement } from "../utils/create-element.js";

let MOCK_ID = 332523;

export function listenCreateTodoForm(form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const { value } = event.target.title;

    const todoElement = createTodoElement({
      task_id: MOCK_ID++,
      is_completed: false,
      user_id: 1,
      title: value,
    });

    document.querySelector('.todo-list').prepend(todoElement);

    form.reset()
  });
}

export function createTodoElement({
  task_id,
  user_id,
  is_completed,
  title,
}) {
  const template = document.querySelector('template#todo-template');
  const clone = template.content.cloneNode(true);
  const todo_item = clone.querySelector('.todo-item');
  const checkbox = clone.querySelector('.todo-check[data-action="toggle-completed"]')
  if (is_completed) {
    checkbox.checked = true
    todo_item.setAttribute('data-completed', 'true')
  }
  todo_item.setAttribute('data-task-id', task_id)
  todo_item.setAttribute('data-user-id', user_id)
  todo_item.querySelector('.todo-item__title').textContent = title

  return clone;
}

export function createTodoElement_CREATE_ELEMENT({
  task_id,
  user_id,
  is_completed,
  title,
}) {
  const checkbox = createElement('input', {
    classes: 'todo-check',
    attributes: {
      ...(is_completed ? { checked: is_completed, } : {}),
      type: 'checkbox',
      "data-action": "toggle-completed",
      "aria-label": `Статус задачи ${task_id}`
    }
  });
  const title_el = createElement('p', {
    classes: 'todo-item__title',
    textContent: title,
    attributes: {
      "data-task-title": title
    }
  });
  const item_body = createElement('div', {
    classes: 'todo-item__body',
    attributes: {
      "data-task-body": '',
    },
    children: [title_el]
  });
  const todo_item = createElement('li', {
    classes: 'todo-item',
    attributes: {
      "data-task-id": task_id,
      "data-user-id": user_id,
      "data-completed": is_completed,
    },
    children: [checkbox, item_body]
  })

  return todo_item;
}