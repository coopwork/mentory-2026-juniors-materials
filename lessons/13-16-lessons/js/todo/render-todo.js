import { createTodoElement } from "./create-todo-element.js";
import { todos_list } from "./index.js";

export function renderTodos(parent, filteredTodos) {
  parent.innerHTML = '';

  (filteredTodos ? filteredTodos : todos_list)?.forEach((todo) => {
    const element = createTodoElement({
      task_id: todo.id,
      user_id: todo.userId,
      title: todo.title,
      is_completed: todo.completed,
    })
    parent.prepend(element);
  });
};