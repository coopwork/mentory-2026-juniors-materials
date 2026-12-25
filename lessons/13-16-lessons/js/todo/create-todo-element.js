import { createElement } from "../utils/create-element.js";
import { createTodoRequest } from "./api.js";
import { todos_list } from "./index.js";
import { updateTodoDashboard } from "./todo-dashboard.js";


export function listenCreateTodoForm(form, updateTodos) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const { value } = event.target.title;

    const newTodo = {
      completed: false,
      userId: 1,
      title: value,
    }

    const result = await createTodoRequest(newTodo)

    const todoElement = createTodoElement(
      {
        id: result.id,
        is_completed: result.completed,
        user_id: result.userId,
        title: result.title,
      }
    );

    const updatedTodos = [
      ...todos_list,
      result
    ];

    updateTodos(updatedTodos);

    updateTodoDashboard(updatedTodos);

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