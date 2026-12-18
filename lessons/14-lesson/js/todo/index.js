import { getTodosRequest } from './api.js';
import { createTodoElement, listenCreateTodoForm } from './create-todo-element.js';
import { deleteAllComplitedTodos, deleteTodo } from './delete-todo-element.js';
import { updateTodoElement } from './update-todo-element.js';




export async function initTodo() {
  const todos = await getTodosRequest();

  listenCreateTodoForm(document.querySelector('.todo-form__fields[data-task-form]'));

  const todo_panels = document.querySelectorAll('.panel.tasks');

  todo_panels.forEach((todo_panel_element) => {

    const todo_list = todo_panel_element.querySelector('.todo-list[data-task-list]');
    todos?.forEach((todo) => {
      const element = createTodoElement({
        task_id: todo.id,
        user_id: todo.userId,
        title: todo.title,
        is_completed: todo.completed,
      })
      todo_list.append(element)
    });

    todo_panel_element.addEventListener('click', (event) => {
      const clickedElement = event.target;

      updateTodoElement(event);
      deleteTodo(event);
      deleteAllComplitedTodos(event, todo_panel_element)

    });
  });


}