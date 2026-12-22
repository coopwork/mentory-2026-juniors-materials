import { getTodosRequest } from './api.js';
import { createTodoElement, listenCreateTodoForm } from './create-todo-element.js';
import { deleteAllComplitedTodos, deleteTodo } from './delete-todo-element.js';
import { updateTodoDashboard } from './todo-dashboard.js';
import { updateTodoElement } from './update-todo-element.js';


export let todos_list = [];
const updateTodos = (updatedTodos) => {
  todos_list = updatedTodos
}

export async function initTodo() {
  const todos = await getTodosRequest();
  todos.forEach(todo => todos_list.push(todo));
  updateTodoDashboard(todos_list);

  listenCreateTodoForm(document.querySelector('.todo-form__fields[data-task-form]'), updateTodos);

  const todo_panels = document.querySelectorAll('.panel.tasks');

  todo_panels.forEach((todo_panel_element) => {

    const todo_list = todo_panel_element.querySelector('.todo-list[data-task-list]');
    todos_list?.forEach((todo) => {
      const element = createTodoElement({
        task_id: todo.id,
        user_id: todo.userId,
        title: todo.title,
        is_completed: todo.completed,
      })
      todo_list.append(element)
    });

    todo_panel_element.addEventListener('click', async (event) => {
      const clickedElement = event.target;

      updateTodoElement(event, todos_list);
      todos_list = await deleteTodo(event);
      todos_list = await deleteAllComplitedTodos(event, todo_panel_element);

    });
  });


}