import { getTodosRequest } from './api.js';
import { createTodoElement, listenCreateTodoForm } from './create-todo-element.js';
import { deleteAllComplitedTodos, deleteTodo } from './delete-todo-element.js';
import { filterTodos } from './filter-todos.js';
import { renderTodos } from './render-todo.js';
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

    const todo_list_element = todo_panel_element.querySelector('.todo-list[data-task-list]');
    
    filterTodos(todo_list_element);

    todo_panel_element.addEventListener('click', async (event) => {
      const clickedElement = event.target;

      updateTodoElement(event, updateTodos);
      todos_list = await deleteTodo(event);
      todos_list = await deleteAllComplitedTodos(event, todo_panel_element);

    });
  });


}